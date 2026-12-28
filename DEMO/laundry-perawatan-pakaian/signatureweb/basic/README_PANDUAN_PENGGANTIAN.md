# Panduan Penggantian Konten & SEO — Serat Studio (D083)

Panduan ini disusun mengikuti struktur folder **sebenarnya** dari `SERAT_STUDIO_WEBSITE/`. Seluruh blok **KODE SAAT INI** disalin langsung dari file sumber agar bisa dicari dengan `Ctrl+F` tanpa menebak.

> **Contoh domain pengganti** di bawah menggunakan `https://seratstudio.co.id`. Ganti dengan domain resmi Anda sendiri (tanpa garis miring `/` di akhir).

---

## Status Fitur Tambahan SEO
- **`hreflang`:** **TIDAK DIGUNAKAN** — Situs ini memakai pengalih bahasa dinamis (`localStorage: serat_lang`) pada satu URL per halaman.
- **Analytics / Tracking (GA4, Meta Pixel, GTM):** **TIDAK DIGUNAKAN** — Tidak ada skrip pelacakan di dalam paket demo ini.

---

## 1. Penggantian Konfigurasi Global (`assets/js/translations.js`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.SERAT_CONFIG`
- **Posisi pemasangan:** Baris 7–15 di bagian paling atas file.

### KODE SAAT INI
```js
window.SERAT_CONFIG = {
  brandName: 'Serat Studio',
  whatsappNumber: '6281300000083', // CONTOH DEMO — wajib diganti nomor pelanggan
  email: 'halo@seratstudio.example', // CONTOH DEMO — wajib diganti email pelanggan
  instagram: 'https://instagram.com/seratstudio.demo',
  domain: 'https://GANTI_DENGAN_DOMAIN_FINAL',
  mapsUrl: 'https://maps.google.com/?q=Jl.+Senopati,+Jakarta+Selatan',
  mapsEmbed: 'https://www.google.com/maps?q=Jalan+Senopati+Jakarta+Selatan&output=embed',
};
```

### KODE PENGGANTI
```js
window.SERAT_CONFIG = {
  brandName: 'Nama Laundry Anda',
  whatsappNumber: '6281234567890',
  email: 'halo@seratstudio.co.id',
  instagram: 'https://instagram.com/namalaundryanda',
  domain: 'https://seratstudio.co.id',
  mapsUrl: 'https://maps.google.com/?q=Alamat+Usaha+Anda',
  mapsEmbed: 'https://www.google.com/maps?q=Alamat+Usaha+Anda&output=embed',
};
```

- **Boleh diubah:** Nilai string di dalam tanda kutip (`brandName`, `whatsappNumber`, `email`, `instagram`, `domain`, `mapsUrl`, `mapsEmbed`).
- **Tidak boleh diubah:** Nama variabel `window.SERAT_CONFIG`, nama properti/key, tanda koma, dan tanda kurung kurawal. Format `whatsappNumber` wajib diawali `62` tanpa `+`, spasi, atau `-`.
- **Langkah pemeriksaan:** Buka `index.html` di browser, klik tombol **Order WA** di pojok kanan bawah, pastikan URL mengarah ke `https://wa.me/6281234567890`.

---

## 2. SEO Beranda (`index.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/index.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Serat Studio` dan `application/ld+json`
- **Posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok meta SEO dan JSON-LD di bawah.

### A. Meta Title, Description, Canonical, OpenGraph & Twitter Card
#### KODE SAAT INI
```html
  <title>Serat Studio — Laundry &amp; Perawatan Pakaian Modern</title>
  <meta name="description" content="Layanan laundry kiloan terpisah, dry clean blazer, setrika uap presisi, perawatan sepatu, dan antar-jemput harian di Serat Studio.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Serat Studio — Laundry &amp; Perawatan Pakaian Modern">
  <meta property="og:description" content="Layanan laundry kiloan terpisah, dry clean blazer, setrika uap presisi, perawatan sepatu, dan antar-jemput harian di Serat Studio.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier-serat.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Serat Studio — Laundry &amp; Perawatan Pakaian Modern">
  <meta name="twitter:description" content="Layanan laundry kiloan terpisah, dry clean blazer, setrika uap presisi, perawatan sepatu, dan antar-jemput harian di Serat Studio.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier-serat.jpg">
```

#### KODE PENGGANTI
```html
  <title>Nama Laundry Anda — Laundry &amp; Perawatan Pakaian Modern</title>
  <meta name="description" content="Layanan laundry kiloan terpisah, dry clean, setrika uap, perawatan sepatu, dan antar-jemput harian di kota Anda.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/index.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Nama Laundry Anda — Laundry &amp; Perawatan Pakaian Modern">
  <meta property="og:description" content="Layanan laundry kiloan terpisah, dry clean, setrika uap, perawatan sepatu, dan antar-jemput harian di kota Anda.">
  <meta property="og:url" content="https://seratstudio.co.id/index.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/01-hero-atelier-serat.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Laundry Anda — Laundry &amp; Perawatan Pakaian Modern">
  <meta name="twitter:description" content="Layanan laundry kiloan terpisah, dry clean, setrika uap, perawatan sepatu, dan antar-jemput harian di kota Anda.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/01-hero-atelier-serat.jpg">
```

### B. JSON-LD `DryCleaningOrLaundry`
#### KODE SAAT INI
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Serat Studio",
    "description": "Layanan laundry kiloan terpisah, dry clean blazer, setrika uap presisi, perawatan sepatu, dan antar-jemput harian (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier-serat.jpg",
    "telephone": "+6281300000083",
    "email": "halo@seratstudio.example",
    "priceRange": "Rp10.000 - Rp65.000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Senopati No. 42",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 08:00-20:00"
  }
  </script>
```

#### KODE PENGGANTI
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Nama Laundry Anda",
    "description": "Layanan laundry kiloan terpisah, dry clean blazer, setrika uap presisi, perawatan sepatu, dan antar-jemput harian.",
    "url": "https://seratstudio.co.id/index.html",
    "image": "https://seratstudio.co.id/assets/images/01-hero-atelier-serat.jpg",
    "telephone": "+6281234567890",
    "email": "halo@seratstudio.co.id",
    "priceRange": "Rp10.000 - Rp65.000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Alamat Asli No. 10",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 08:00-20:00"
  }
  </script>
```

- **Boleh diubah:** Isi `content="..."`, teks `<title>`, domain `https://...`, `name`, `description`, `telephone`, `email`, `priceRange`, `address`, dan `openingHours`.
- **Tidak boleh diubah:** Nama atribut (`property`, `name`, `rel`), `@context`, `@type`, struktur kurung kurawal JSON, dan jangan menyisakan koma berlebih di baris terakhir objek JSON.
- **Langkah pemeriksaan:** Buka `index.html` → tekan `Ctrl+U` (View Source) → pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`. Validasi JSON-LD di Rich Results Test setelah website online.

---

## 3. SEO Halaman Tentang (`pages/tentang.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/tentang.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Tentang Laundry`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Tentang Laundry — Serat Studio</title>
  <meta name="description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Serat Studio.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Tentang Laundry — Serat Studio">
  <meta property="og:description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Serat Studio.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-cuci-modern.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Laundry — Serat Studio">
  <meta name="twitter:description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Serat Studio.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-cuci-modern.jpg">
```

### KODE PENGGANTI
```html
  <title>Tentang Laundry — Nama Laundry Anda</title>
  <meta name="description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Nama Laundry Anda.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/tentang.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Tentang Laundry — Nama Laundry Anda">
  <meta property="og:description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Nama Laundry Anda.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/tentang.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/02-mesin-cuci-modern.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Laundry — Nama Laundry Anda">
  <meta name="twitter:description" content="Profil usaha, standar kebersihan air &amp; mesin, alur kerja harian, dan komitmen perawatan serat di Nama Laundry Anda.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/02-mesin-cuci-modern.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "AboutPage"` — ganti `"url"` dari `https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html` menjadi `https://seratstudio.co.id/pages/tentang.html`.
- **Boleh / tidak boleh diubah:** Sama seperti bagian 2 (ubah isi nilai teks & domain saja; pertahankan nama tag/atribut dan path `/pages/tentang.html`).
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` dengan `Ctrl+F` di `pages/tentang.html` dan pastikan hasil pencarian **0**.

---

## 4. SEO Halaman Daftar Layanan (`pages/layanan.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/layanan.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Daftar Layanan`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Daftar Layanan — Serat Studio</title>
  <meta name="description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Daftar Layanan — Serat Studio">
  <meta property="og:description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-dry-clean-blazer.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Layanan — Serat Studio">
  <meta name="twitter:description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-dry-clean-blazer.jpg">
```

### KODE PENGGANTI
```html
  <title>Daftar Layanan — Nama Laundry Anda</title>
  <meta name="description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/layanan.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Daftar Layanan — Nama Laundry Anda">
  <meta property="og:description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/layanan.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/03-dry-clean-blazer.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Layanan — Nama Laundry Anda">
  <meta name="twitter:description" content="Jelajahi layanan cuci kiloan, satuan linen, dry clean, setrika uap, sepatu kulit, dan tekstil rumah lengkap dengan filter kategori.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/03-dry-clean-blazer.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "CollectionPage"` — ganti `"url"` menjadi `https://seratstudio.co.id/pages/layanan.html`.
- **Boleh / tidak boleh diubah:** Ubah domain & nama usaha; jangan menghapus tag `canonical`, `og:image`, atau atribut `robots`.
- **Langkah pemeriksaan:** Pastikan `GANTI_DENGAN_DOMAIN_FINAL` sudah 0 hasil di `pages/layanan.html`.

---

## 5. SEO Halaman Detail Perawatan (`pages/detail-perawatan.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/detail-perawatan.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Detail Perawatan`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Detail Perawatan — Serat Studio</title>
  <meta name="description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Serat Studio.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Detail Perawatan — Serat Studio">
  <meta property="og:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Serat Studio.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-setrika-uap-presisi.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Perawatan — Serat Studio">
  <meta name="twitter:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Serat Studio.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-setrika-uap-presisi.jpg">
```

### KODE PENGGANTI
```html
  <title>Detail Perawatan — Nama Laundry Anda</title>
  <meta name="description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Nama Laundry Anda.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/detail-perawatan.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Detail Perawatan — Nama Laundry Anda">
  <meta property="og:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Nama Laundry Anda.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/detail-perawatan.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/04-setrika-uap-presisi.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Perawatan — Nama Laundry Anda">
  <meta name="twitter:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, serta ketentuan penanganan khusus di Nama Laundry Anda.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/04-setrika-uap-presisi.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "Service"` — ganti `"url"` menjadi `https://seratstudio.co.id/pages/detail-perawatan.html` dan `"provider.name"` ke nama usaha Anda.
- **Boleh / tidak boleh diubah:** Ubah nama & domain; jangan mengubah path file `detail-perawatan.html` atau parameter `?layanan=...`.
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` → pastikan 0 hasil.

---

## 6. SEO Halaman Daftar Harga (`pages/harga.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/harga.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Daftar Harga`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Daftar Harga — Serat Studio</title>
  <meta name="description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya demo.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Daftar Harga — Serat Studio">
  <meta property="og:description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya demo.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-paket-antar-jemput.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Harga — Serat Studio">
  <meta name="twitter:description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya demo.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-paket-antar-jemput.jpg">
```

### KODE PENGGANTI
```html
  <title>Daftar Harga — Nama Laundry Anda</title>
  <meta name="description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/harga.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Daftar Harga — Nama Laundry Anda">
  <meta property="og:description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/harga.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/06-paket-antar-jemput.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Harga — Nama Laundry Anda">
  <meta name="twitter:description" content="Transparansi tarif cuci per kg, satuan dry clean, perawatan sepatu, minimum order, dan estimator biaya.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/06-paket-antar-jemput.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "WebPage"` — ganti `"url"` menjadi `https://seratstudio.co.id/pages/harga.html`.
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` → pastikan 0 hasil.

---

## 7. SEO Halaman Alur Pemesanan (`pages/alur.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/alur.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Alur Pemesanan`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Alur Pemesanan — Serat Studio</title>
  <meta name="description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Alur Pemesanan — Serat Studio">
  <meta property="og:description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-detail-drum-logam.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alur Pemesanan — Serat Studio">
  <meta name="twitter:description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-detail-drum-logam.jpg">
```

### KODE PENGGANTI
```html
  <title>Alur Pemesanan — Nama Laundry Anda</title>
  <meta name="description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/alur.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Alur Pemesanan — Nama Laundry Anda">
  <meta property="og:description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/alur.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/08-detail-drum-logam.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alur Pemesanan — Nama Laundry Anda">
  <meta name="twitter:description" content="Enam tahapan mudah mulai dari drop-off atau pickup, pencatatan tag, pencucian terpisah, quality check, hingga pengantaran.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/08-detail-drum-logam.jpg">
```

- **Boleh / tidak boleh diubah:** Ubah domain & nama usaha. Jangan menghapus array `"step"` pada JSON-LD `HowTo`.
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` → pastikan 0 hasil.

---

## 8. SEO Halaman Pickup & Delivery (`pages/jemput.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/jemput.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Pickup &amp; Delivery`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Pickup &amp; Delivery — Serat Studio</title>
  <meta name="description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan contoh, peta lokasi, dan formulir permintaan penjemputan.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/jemput.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Pickup &amp; Delivery — Serat Studio">
  <meta property="og:description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan contoh, peta lokasi, dan formulir permintaan penjemputan.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/jemput.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-detail-tas-kirim.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pickup &amp; Delivery — Serat Studio">
  <meta name="twitter:description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan contoh, peta lokasi, dan formulir permintaan penjemputan.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-detail-tas-kirim.jpg">
```

### KODE PENGGANTI
```html
  <title>Pickup &amp; Delivery — Nama Laundry Anda</title>
  <meta name="description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan, peta lokasi, dan formulir permintaan penjemputan.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/jemput.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Pickup &amp; Delivery — Nama Laundry Anda">
  <meta property="og:description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan, peta lokasi, dan formulir permintaan penjemputan.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/jemput.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/10-detail-tas-kirim.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pickup &amp; Delivery — Nama Laundry Anda">
  <meta name="twitter:description" content="Cakupan zona jemput/antar, jadwal kurir, biaya perjalanan, peta lokasi, dan formulir permintaan penjemputan.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/10-detail-tas-kirim.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "ContactPage"` — ganti `"url"` menjadi `https://seratstudio.co.id/pages/jemput.html`.
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` → pastikan 0 hasil.

---

## 9. SEO Halaman Standar & Penanganan (`pages/standar.html`)
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/pages/standar.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Standar &amp; Penanganan`
- **Posisi pemasangan:** Di dalam elemen `<head>`.

### KODE SAAT INI
```html
  <title>Standar &amp; Penanganan — Serat Studio</title>
  <meta name="description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Serat Studio">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Serat Studio">
  <meta property="og:title" content="Standar &amp; Penanganan — Serat Studio">
  <meta property="og:description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-detail-uap-kerah.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Standar &amp; Penanganan — Serat Studio">
  <meta name="twitter:description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-detail-uap-kerah.jpg">
```

### KODE PENGGANTI
```html
  <title>Standar &amp; Penanganan — Nama Laundry Anda</title>
  <meta name="description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Nama Laundry Anda">
  <meta name="theme-color" content="#F4F7F8">
  <link rel="canonical" href="https://seratstudio.co.id/pages/standar.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Laundry Anda">
  <meta property="og:title" content="Standar &amp; Penanganan — Nama Laundry Anda">
  <meta property="og:description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta property="og:url" content="https://seratstudio.co.id/pages/standar.html">
  <meta property="og:image" content="https://seratstudio.co.id/assets/images/09-detail-uap-kerah.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Standar &amp; Penanganan — Nama Laundry Anda">
  <meta name="twitter:description" content="Aturan pemisahan warna, pemilihan deterjen lembut, pra-perawatan noda, suhu setrika uap, dan penanganan bahan halus.">
  <meta name="twitter:image" content="https://seratstudio.co.id/assets/images/09-detail-uap-kerah.jpg">
```

- **Penanda pencarian JSON-LD (`Ctrl+F`):** `"@type": "WebPage"` — ganti `"url"` menjadi `https://seratstudio.co.id/pages/standar.html`.
- **Langkah pemeriksaan:** Cari `GANTI_DENGAN_DOMAIN_FINAL` → pastikan 0 hasil.

---

## 10. Penggantian `sitemap.xml` & `robots.txt`

### A. `sitemap.xml`
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/sitemap.xml`
- **Penanda pencarian (`Ctrl+F`):** `GANTI_DENGAN_DOMAIN_FINAL`
- **Instruksi:** Gunakan fitur *Find & Replace All* untuk mengganti `https://GANTI_DENGAN_DOMAIN_FINAL` menjadi `https://seratstudio.co.id` (jangan ubah tag `<urlset>`, `<url>`, atau `<loc>`).

#### KODE SAAT INI (contoh entri pertama)
```xml
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/index.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
```

#### KODE PENGGANTI
```xml
  <url>
    <loc>https://seratstudio.co.id/index.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
```

### B. `robots.txt`
- **Lokasi file:** `SERAT_STUDIO_WEBSITE/robots.txt`
- **Penanda pencarian (`Ctrl+F`):** `Sitemap:`

#### KODE SAAT INI
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

#### KODE PENGGANTI
```text
User-agent: *
Allow: /

Sitemap: https://seratstudio.co.id/sitemap.xml
```

- **Boleh diubah:** Domain pada baris `Sitemap:`.
- **Tidak boleh diubah:** Baris `User-agent: *` dan `Allow: /`.
- **Langkah pemeriksaan:** Setelah unggah ke hosting, buka `https://domain-anda.com/robots.txt` dan `https://domain-anda.com/sitemap.xml` di browser, pastikan keduanya tampil tanpa error 404.

---

## 11. Cara Mengemas Ulang ke `.zip` Lokal
Jika Anda mengedit file secara lokal lalu ingin mengemasnya ulang menjadi arsip `.zip` siap unggah:
- **Linux / macOS:**
  ```bash
  zip -r 083_SERAT_STUDIO_WEBSITE_FINAL.zip SERAT_STUDIO_WEBSITE
  ```
- **Windows (PowerShell):**
  ```powershell
  Compress-Archive -Path SERAT_STUDIO_WEBSITE -DestinationPath 083_SERAT_STUDIO_WEBSITE_FINAL.zip -Force
  ```
Pastikan struktur di dalam `.zip` tetap memiliki **satu folder root** `SERAT_STUDIO_WEBSITE/`.
