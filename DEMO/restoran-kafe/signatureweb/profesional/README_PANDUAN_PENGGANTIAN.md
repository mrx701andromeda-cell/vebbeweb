# Panduan Penggantian Konten, Gambar & Kode SEO — Piring Pertama (D098)

Panduan ini disusun 100% mengikuti file aktual dalam folder `Piring_Pertama_WEBSITE/` (**12 halaman HTML**, **18 file foto di `assets/images/`**, `sitemap.xml`, `robots.txt`, `assets/js/translations.js`, dan `assets/js/main.js`).

## A. Penggantian Kode SEO Verbatim (Semua 12 Halaman HTML)

### 1. `index.html`

- **Lokasi folder dan nama file HTML**: Root proyek: `index.html`
- **Penanda pencarian Ctrl+F**: `<title>Piring Pertama — Restoran & Kafe Kontemporer Jakarta</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Piring Pertama — Restoran & Kafe Kontemporer Jakarta</title>
  <meta name="description" content="Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Piring Pertama — Restoran & Kafe Kontemporer Jakarta" />
  <meta property="og:description" content="Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-dining-room.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Piring Pertama — Restoran & Kafe Kontemporer Jakarta" />
  <meta name="twitter:description" content="Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-dining-room.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Piring Pertama — Restoran & Kafe Kontemporer Jakarta</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Piring Pertama — Restoran & Kafe Kontemporer Jakarta" />
  <meta property="og:description" content="Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta property="og:url" content="https://piringpertama.co.id/" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/hero-dining-room.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Piring Pertama — Restoran & Kafe Kontemporer Jakarta" />
  <meta name="twitter:description" content="Nikmati hidangan lokal berapi terbuka, kopi sangrai artisan, dan ruang makan tenang bernuansa lumut dan oat di Piring Pertama, Cipete Selatan." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/hero-dining-room.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="display-hero" data-i18n="home.hero.title">Meja hangat untuk setiap pertemuan pertama.</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="./assets/images/hero-dining-room.jpg" alt="Ruang makan utama berdinding hijau lumut Piring Pertama" width="1408" height="768" fetchpriority="high" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.home.title` dan `meta.home.desc` di `assets/js/translations.js`.

---

### 2. `pages/tentang.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/tentang.html`
- **Penanda pencarian Ctrl+F**: `<title>Tentang Restoran — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Tentang Restoran — Piring Pertama</title>
  <meta name="description" content="Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Tentang Restoran — Piring Pertama" />
  <meta property="og:description" content="Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-moss-corner.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Restoran — Piring Pertama" />
  <meta name="twitter:description" content="Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-moss-corner.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Tentang Restoran — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Tentang Restoran — Piring Pertama" />
  <meta property="og:description" content="Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/tentang.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/interior-moss-corner.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Restoran — Piring Pertama" />
  <meta name="twitter:description" content="Cerita dapur Piring Pertama, filosofi bahan lokal musiman, proses masak, dan profil tim kuliner kami." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/interior-moss-corner.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="about.title">Cerita di Balik Piring Pertama</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/interior-moss-corner.jpg" alt="Sudut intim lampu gantung anyaman di Piring Pertama" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.about.title` dan `meta.about.desc` di `assets/js/translations.js`.

---

### 3. `pages/menu-makanan.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/menu-makanan.html`
- **Penanda pencarian Ctrl+F**: `<title>Menu Makanan — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Menu Makanan — Piring Pertama</title>
  <meta name="description" content="Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Menu Makanan — Piring Pertama" />
  <meta property="og:description" content="Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-mains-spread.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Makanan — Piring Pertama" />
  <meta name="twitter:description" content="Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-mains-spread.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Menu Makanan — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/menu-makanan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Menu Makanan — Piring Pertama" />
  <meta property="og:description" content="Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/menu-makanan.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/table-mains-spread.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Makanan — Piring Pertama" />
  <meta name="twitter:description" content="Jelajahi kategori menu makanan Piring Pertama: hidangan pembuka, menu utama, penutup, lengkap dengan harga contoh dan catatan alergen." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/table-mains-spread.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="food.title">Menu Makanan</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/dish-roasted-chicken.jpg" alt="D-03" loading="lazy" data-i18n-alt="dish.d3.name" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.food.title` dan `meta.food.desc` di `assets/js/translations.js`.

---

### 4. `pages/detail-menu.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/detail-menu.html`
- **Penanda pencarian Ctrl+F**: `<title>Detail Menu & Komposisi — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Detail Menu & Komposisi — Piring Pertama</title>
  <meta name="description" content="Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Detail Menu & Komposisi — Piring Pertama" />
  <meta property="og:description" content="Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/dish-roasted-chicken.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Menu & Komposisi — Piring Pertama" />
  <meta name="twitter:description" content="Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/dish-roasted-chicken.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Detail Menu & Komposisi — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/detail-menu.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Detail Menu & Komposisi — Piring Pertama" />
  <meta property="og:description" content="Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/detail-menu.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/dish-roasted-chicken.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Menu & Komposisi — Piring Pertama" />
  <meta name="twitter:description" content="Lihat foto hidangan, komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, harga, dan rekomendasi pendamping di Piring Pertama." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/dish-roasted-chicken.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="det.title">Detail Menu</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img id="dishImg" src="../assets/images/dish-roasted-chicken.jpg" alt="Ayam Panggang Herbal Lumut dengan minyak daun ketumbar" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.detail.title` dan `meta.detail.desc` di `assets/js/translations.js`.

---

### 5. `pages/menu-minuman.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/menu-minuman.html`
- **Penanda pencarian Ctrl+F**: `<title>Menu Minuman — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Menu Minuman — Piring Pertama</title>
  <meta name="description" content="Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Menu Minuman — Piring Pertama" />
  <meta property="og:description" content="Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/bar-drinks-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Minuman — Piring Pertama" />
  <meta name="twitter:description" content="Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/bar-drinks-duo.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Menu Minuman — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/menu-minuman.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Menu Minuman — Piring Pertama" />
  <meta property="og:description" content="Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/menu-minuman.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/bar-drinks-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Minuman — Piring Pertama" />
  <meta name="twitter:description" content="Kopi seduh manual, espresso artisan, latte pandan oat, dan tonik jeruk rempah dalam pilihan panas maupun dingin." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/bar-drinks-duo.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="drinks.title">Menu Minuman</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/drink-pourover-espresso.jpg" alt="Teko keramik pour-over dan cangkir espresso di atas nampan kayu" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.drinks.title` dan `meta.drinks.desc` di `assets/js/translations.js`.

---

### 6. `pages/paket-promo.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/paket-promo.html`
- **Penanda pencarian Ctrl+F**: `<title>Paket & Promo — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Paket & Promo — Piring Pertama</title>
  <meta name="description" content="Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Paket & Promo — Piring Pertama" />
  <meta property="og:description" content="Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-dessert-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket & Promo — Piring Pertama" />
  <meta name="twitter:description" content="Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-dessert-duo.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Paket & Promo — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/paket-promo.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Paket & Promo — Piring Pertama" />
  <meta property="og:description" content="Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/paket-promo.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/table-dessert-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket & Promo — Piring Pertama" />
  <meta name="twitter:description" content="Paket makan bersama, bundling makan siang kantor, promo musiman akhir pekan, syarat promo, dan periode berlaku demonstrasi." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/table-dessert-duo.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="promo.title">Paket & Promo</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/table-starters-spread.jpg" alt="Pasangan menu pembuka di atas taplak linen oat" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.promos.title` dan `meta.promos.desc` di `assets/js/translations.js`.

---

### 7. `pages/suasana-area.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/suasana-area.html`
- **Penanda pencarian Ctrl+F**: `<title>Suasana & Area — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Suasana & Area — Piring Pertama</title>
  <meta name="description" content="Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Suasana & Area — Piring Pertama" />
  <meta property="og:description" content="Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/space-courtyard-patio.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Suasana & Area — Piring Pertama" />
  <meta name="twitter:description" content="Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/space-courtyard-patio.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Suasana & Area — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/suasana-area.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Suasana & Area — Piring Pertama" />
  <meta property="og:description" content="Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/suasana-area.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/space-courtyard-patio.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Suasana & Area — Piring Pertama" />
  <meta name="twitter:description" content="Kenali pilihan ruang makan indoor hijau lumut, teras taman outdoor teduh, meja jendela pagi, dan ruang makan privat." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/space-courtyard-patio.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="spaces.title">Suasana & Area Makan</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/space-courtyard-patio.jpg" alt="Teras taman courtyard dengan meja kayu panjang espresso" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.spaces.title` dan `meta.spaces.desc` di `assets/js/translations.js`.

---

### 8. `pages/fasilitas.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/fasilitas.html`
- **Penanda pencarian Ctrl+F**: `<title>Fasilitas Restoran — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Fasilitas Restoran — Piring Pertama</title>
  <meta name="description" content="Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Fasilitas Restoran — Piring Pertama" />
  <meta property="og:description" content="Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-window-tables.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Restoran — Piring Pertama" />
  <meta name="twitter:description" content="Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-window-tables.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Fasilitas Restoran — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Fasilitas Restoran — Piring Pertama" />
  <meta property="og:description" content="Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/fasilitas.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/interior-window-tables.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Restoran — Piring Pertama" />
  <meta name="twitter:description" content="Informasi Wi-Fi, area parkir, kursi keluarga ramah anak, aksesibilitas kursi roda, metode pembayaran, dan fasilitas pendukung." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/interior-window-tables.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="fac.title">Fasilitas Restoran</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/interior-window-tables.jpg" alt="Deretan meja kayu dekat jendela pagi dengan tanaman hijau" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.facilities.title` dan `meta.facilities.desc` di `assets/js/translations.js`.

---

### 9. `pages/reservasi.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/reservasi.html`
- **Penanda pencarian Ctrl+F**: `<title>Reservasi Meja — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Reservasi Meja — Piring Pertama</title>
  <meta name="description" content="Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Reservasi Meja — Piring Pertama" />
  <meta property="og:description" content="Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/detail-table-setting.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Reservasi Meja — Piring Pertama" />
  <meta name="twitter:description" content="Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/detail-table-setting.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Reservasi Meja — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/reservasi.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Reservasi Meja — Piring Pertama" />
  <meta property="og:description" content="Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/reservasi.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/detail-table-setting.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Reservasi Meja — Piring Pertama" />
  <meta name="twitter:description" content="Cara reservasi meja, pilihan area makan, jam layanan, peta lokasi Cipete demo, FAQ, dan formulir permintaan reservasi frontend." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/detail-table-setting.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="res.title">Reservasi Meja</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/detail-table-setting.jpg" alt="Detail linen oat, menu kertas taktil, dan cangkir keramik" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.reservation.title` dan `meta.reservation.desc` di `assets/js/translations.js`.

---

### 10. `pages/catering-acara.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/catering-acara.html`
- **Penanda pencarian Ctrl+F**: `<title>Catering & Acara Privat — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Catering & Acara Privat — Piring Pertama</title>
  <meta name="description" content="Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Catering & Acara Privat — Piring Pertama" />
  <meta property="og:description" content="Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/space-garden-pergola.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Catering & Acara Privat — Piring Pertama" />
  <meta name="twitter:description" content="Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/space-garden-pergola.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Catering & Acara Privat — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/catering-acara.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Catering & Acara Privat — Piring Pertama" />
  <meta property="og:description" content="Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/catering-acara.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/space-garden-pergola.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Catering & Acara Privat — Piring Pertama" />
  <meta name="twitter:description" content="Paket catering prasmanan meja, coffee break studio, acara keluarga intim, kapasitas tamu, dan permintaan penawaran via WhatsApp." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/space-garden-pergola.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="cat.title">Catering & Acara Privat</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/space-garden-pergola.jpg" alt="Sudut pergola tanaman merambat dan kursi rotan luar ruang" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.catering.title` dan `meta.catering.desc` di `assets/js/translations.js`.

---

### 11. `pages/galeri.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/galeri.html`
- **Penanda pencarian Ctrl+F**: `<title>Galeri Kuliner — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Galeri Kuliner — Piring Pertama</title>
  <meta name="description" content="Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Galeri Kuliner — Piring Pertama" />
  <meta property="og:description" content="Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-mains-spread.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri Kuliner — Piring Pertama" />
  <meta name="twitter:description" content="Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/table-mains-spread.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Galeri Kuliner — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/galeri.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Galeri Kuliner — Piring Pertama" />
  <meta property="og:description" content="Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/galeri.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/table-mains-spread.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri Kuliner — Piring Pertama" />
  <meta name="twitter:description" content="Arsip 18 foto makanan, minuman artisan, kue panggang, dan sudut ruang Piring Pertama dengan filter kategori serta lightbox layar penuh." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/table-mains-spread.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="gal.title">Galeri Kuliner</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/hero-dining-room.jpg" alt="Ruang makan utama berdinding hijau lumut Piring Pertama" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.gallery.title` dan `meta.gallery.desc` di `assets/js/translations.js`.

---

### 12. `pages/testimoni.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/testimoni.html`
- **Penanda pencarian Ctrl+F**: `<title>Testimoni Pelanggan — Piring Pertama</title>`
- **Instruksi posisi pemasangan kode**: Di dalam `<head> ... </head>`, tepat di bawah `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**KODE SAAT INI:**
```html
  <title>Testimoni Pelanggan — Piring Pertama</title>
  <meta name="description" content="Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Testimoni Pelanggan — Piring Pertama" />
  <meta property="og:description" content="Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/dessert-palm-cheesecake.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Testimoni Pelanggan — Piring Pertama" />
  <meta name="twitter:description" content="Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/dessert-palm-cheesecake.jpg" />
```

**KODE PENGGANTI (contoh domain `https://piringpertama.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Testimoni Pelanggan — Piring Pertama</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://piringpertama.co.id/pages/testimoni.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Piring Pertama" />
  <meta property="og:title" content="Testimoni Pelanggan — Piring Pertama" />
  <meta property="og:description" content="Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta property="og:url" content="https://piringpertama.co.id/pages/testimoni.html" />
  <meta property="og:image" content="https://piringpertama.co.id/assets/images/dessert-palm-cheesecake.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Testimoni Pelanggan — Piring Pertama" />
  <meta name="twitter:description" content="Ulasan contoh para tamu yang menikmati santapan pagi, makan malam keluarga, dan kopi sore di Piring Pertama." />
  <meta name="twitter:image" content="https://piringpertama.co.id/assets/images/dessert-palm-cheesecake.jpg" />
```

- **Boleh diubah**: Isi `<title>`, nilai `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`).
- **Tidak boleh diubah**: Nama atribut meta/link, struktur tag, baris favicon `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`, dan tautan CSS `style.css`.
- **Heading `<h1>` saat ini:**
```html
<h1 class="page-title" data-i18n="rev.title">Testimoni Pelanggan</h1>
```
- **Tag `<img>` representatif saat ini:**
```html
<img src="../assets/images/dessert-palm-cheesecake.jpg" alt="Potongan Burnt Cheesecake Gula Aren di piring keramik bintik" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file dengan encoding UTF-8.
  2. Tekan `Ctrl+U` di browser, cari `GANTI_DENGAN_DOMAIN_FINAL` — pastikan sudah tidak ada.
  3. Pastikan judul tab browser berubah dan gambar `og:image` dapat diakses via HTTPS.
  4. Perbarui juga kunci `meta.reviews.title` dan `meta.reviews.desc` di `assets/js/translations.js`.

---

## B. Data Terstruktur JSON-LD

### B1. `Restaurant` — `index.html`
- **Cari dengan Ctrl+F**: `"@type": "Restaurant"`
- **Posisi**: Di dalam `<head>`, tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Piring Pertama",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-dining-room.jpg",
  "servesCuisine": "Indonesian Contemporary",
  "telephone": "+62-812-9876-5432",
  "openingHours": "Tu-Su 08:00-22:00",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Cipete Raya No. 18",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12410",
    "addressCountry": "ID"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Piring Pertama",
  "url": "https://piringpertama.co.id/",
  "image": "https://piringpertama.co.id/assets/images/hero-dining-room.jpg",
  "servesCuisine": "Indonesian Contemporary",
  "telephone": "+62-811-0000-0000",
  "openingHours": "Tu-Su 08:00-22:00",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Cipete Raya No. 18",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12410",
    "addressCountry": "ID"
  }
}
  </script>
```

### B2. `MenuItem` — `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `"@type": "MenuItem"`
- **Posisi**: Di dalam `<head>`, tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MenuItem",
  "name": "Ayam Panggang Herbal Lumut",
  "description": "Dada ayam kampung panggang arang dengan daun bawang bakar dan minyak rempah hijau segar.",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/dish-roasted-chicken.jpg",
  "offers": {
    "@type": "Offer",
    "price": "98000",
    "priceCurrency": "IDR"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MenuItem",
  "name": "Ayam Panggang Herbal Lumut",
  "description": "Dada ayam kampung panggang arang dengan daun bawang bakar dan minyak rempah hijau segar.",
  "image": "https://piringpertama.co.id/assets/images/dish-roasted-chicken.jpg",
  "offers": {
    "@type": "Offer",
    "price": "98000",
    "priceCurrency": "IDR"
  }
}
  </script>
```

### B3. `FAQPage` — `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `"@type": "FAQPage"`
- **Posisi**: Di dalam `<head>`, tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah formulir reservasi ini langsung mengunci meja?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Belum. Ini adalah alur permintaan frontend demo. Meja baru terkonfirmasi setelah balasan resmi tim restoran via WhatsApp."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia pilihan makanan tanpa gluten atau vegetarian?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, kami memiliki Sate Jamur Crispy Rempah (vegetarian) dan beberapa hidangan panggangan bebas gluten. Informasikan alergi saat memesan."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah ada biaya minimal untuk ruang makan privat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ketentuan pemesanan ruang privat atau meja panjang di atas 8 orang dikonfirmasi manual sesuai tanggal dan paket menu."
      }
    },
    {
      "@type": "Question",
      "name": "Bolehkah membawa kue ulang tahun sendiri?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Silakan beri tahu kami minimal sehari sebelumnya. Tim ruang makan dapat membantu menyiapkan piring saji dan sendok."
      }
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah formulir reservasi ini langsung mengunci meja?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Belum. Ini adalah alur permintaan frontend demo. Meja baru terkonfirmasi setelah balasan resmi tim restoran via WhatsApp."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia pilihan makanan tanpa gluten atau vegetarian?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, kami memiliki Sate Jamur Crispy Rempah (vegetarian) dan beberapa hidangan panggangan bebas gluten. Informasikan alergi saat memesan."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah ada biaya minimal untuk ruang makan privat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ketentuan pemesanan ruang privat atau meja panjang di atas 8 orang dikonfirmasi manual sesuai tanggal dan paket menu."
      }
    },
    {
      "@type": "Question",
      "name": "Bolehkah membawa kue ulang tahun sendiri?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Silakan beri tahu kami minimal sehari sebelumnya. Tim ruang makan dapat membantu menyiapkan piring saji dan sendok."
      }
    }
  ]
}
  </script>
```

---

## C. `sitemap.xml` & `robots.txt`

### C1. `sitemap.xml` — Cari Ctrl+F: `GANTI_DENGAN_DOMAIN_FINAL`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
Pengganti:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://piringpertama.co.id/</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/tentang.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/menu-makanan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/detail-menu.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/menu-minuman.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/paket-promo.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/suasana-area.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/fasilitas.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/reservasi.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/catering-acara.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/galeri.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://piringpertama.co.id/pages/testimoni.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

### C2. `robots.txt` — Cari Ctrl+F: `Sitemap:`
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```
Pengganti:
```text
User-agent: *
Allow: /

Sitemap: https://piringpertama.co.id/sitemap.xml
```

---

## D. Daftar 18 File Gambar (`assets/images/`)

| No | Nama File | Kategori | Keterangan |
|---:|---|---|---|
| 01 | `hero-dining-room.jpg` | space | Ruang makan utama berdinding hijau lumut Piring Pertama |
| 02 | `interior-moss-corner.jpg` | space | Sudut intim lampu gantung anyaman di Piring Pertama |
| 03 | `interior-window-tables.jpg` | space | Deretan meja kayu dekat jendela pagi dengan tanaman hijau |
| 04 | `table-mains-spread.jpg` | food | Sajian dua hidangan utama ayam panggang herbal dan iga sapi ungkep |
| 05 | `dish-roasted-chicken.jpg` | food | Ayam Panggang Herbal Lumut dengan minyak daun ketumbar |
| 06 | `dish-braised-ribs.jpg` | food | Iga Sapi Ungkep Rempah di atas nasi melati dan bawang goreng |
| 07 | `table-starters-spread.jpg` | food | Pasangan menu pembuka di atas taplak linen oat |
| 08 | `dish-sourdough-flatbread.jpg` | food | Roti Sourdough Tomat Panggang dengan mentega herbal |
| 09 | `dish-mushroom-skewers.jpg` | food | Sate Jamur Crispy Rempah dengan saus wijen cabai lembut |
| 10 | `bar-drinks-duo.jpg` | drink | Konter seduh kopi keramik dan minuman botani dingin |
| 11 | `drink-pourover-espresso.jpg` | drink | Teko keramik pour-over dan cangkir espresso di atas nampan kayu |
| 12 | `drink-pandan-citrus.jpg` | drink | Pandan Matcha Oat Latte dan Tonik Jeruk Rempah dingin |
| 13 | `table-dessert-duo.jpg` | food | Hidangan penutup burnt cheesecake gula aren dan tart cokelat |
| 14 | `dessert-palm-cheesecake.jpg` | food | Potongan Burnt Cheesecake Gula Aren di piring keramik bintik |
| 15 | `dessert-chocolate-tart.jpg` | food | Tart Cokelat Kapulaga Lapis di atas tatakan espresso |
| 16 | `space-courtyard-patio.jpg` | space | Teras taman courtyard dengan meja kayu panjang espresso |
| 17 | `space-garden-pergola.jpg` | space | Sudut pergola tanaman merambat dan kursi rotan luar ruang |
| 18 | `detail-table-setting.jpg` | space | Detail linen oat, menu kertas taktil, dan cangkir keramik |

## E. Penggantian Identitas, Kontak, Menu & Bahasa

| Item | Status | Lokasi File Aktual | Cara Ganti |
|---|---|---|---|
| Nomor WhatsApp `6281298765432` | WAJIB DIGANTI | `assets/js/main.js` (`WA_NUMBER`) & seluruh HTML | Cari dengan Ctrl+F dan ganti ke nomor bisnis resmi |
| Email `meja@piringpertama.example` & Alamat | WAJIB DIGANTI | `assets/js/translations.js` & 12 HTML | Perbarui di ID dan EN |
| Koordinat Maps `-6.2778,106.8098` | WAJIB DIGANTI | `pages/reservasi.html` | Ganti parameter `q=` pada `iframe` dan tautan |
| Data 6 Menu & Add-On | WAJIB DIGANTI | `assets/js/main.js` (`DISH_DATA`), `pages/menu-makanan.html`, `pages/detail-menu.html` | Sesuaikan nama, harga, komposisi, alergen |
| Teks Dwibahasa ID / EN | WAJIB DIGANTI | `assets/js/translations.js` | Ubah nilai string pada kunci `id` dan `en`, jangan ubah nama kunci |
