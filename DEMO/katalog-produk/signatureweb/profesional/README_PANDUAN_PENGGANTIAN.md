# Panduan Penggantian Konten, Gambar & Kode SEO — Sora Objects (D105)

Panduan ini mengikuti **struktur sebenarnya** dari folder `Sora_Objects_WEBSITE/` yang terdiri dari **12 file HTML**, **18 file gambar di `assets/images/`**, serta file SEO (`sitemap.xml`, `robots.txt`, dan `assets/js/translations.js`).

> **Catatan Kejujuran Aset Foto**: Dari total 18 file `.jpg` di `assets/images/`, 6 foto adalah komposisi studio utama dan 12 foto adalah crop objek/material editorial turunan agar kuota 18 foto terpenuhi rapi. Saat peluncuran klien, Anda dapat mengganti masing-masing file dengan foto final SKU dengan **nama file yang sama persis**.

---

## Bagian A — Penggantian Kode SEO Verbatim (Semua 12 Halaman HTML)

Setiap instruksi di bawah dikutip **persis dari file HTML aktual** proyek ini tanpa ringkasan pintas.

### 1. `index.html`

- **Lokasi folder dan nama file HTML**: Root proyek: `index.html`
- **Penanda pencarian Ctrl+F**: `<title>Sora Objects — Katalog Objek Ruang & Desain Minimalis</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Sora Objects — Katalog Objek Ruang & Desain Minimalis</title>
  <meta name="description" content="Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Sora Objects — Katalog Objek Ruang & Desain Minimalis" />
  <meta property="og:description" content="Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-sora-tabletop.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sora Objects — Katalog Objek Ruang & Desain Minimalis" />
  <meta name="twitter:description" content="Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-sora-tabletop.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Sora Objects — Katalog Objek Ruang & Desain Minimalis</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Sora Objects — Katalog Objek Ruang & Desain Minimalis" />
  <meta property="og:description" content="Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta property="og:url" content="https://soraobjects.co.id/" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/hero-sora-tabletop.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sora Objects — Katalog Objek Ruang & Desain Minimalis" />
  <meta name="twitter:description" content="Temukan katalog Sora Objects: pencahayaan kuningan tua, keramik matte, furnitur oak asap, dan aksesori meja berpresisi tinggi dengan panduan pemesanan jelas." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/hero-sora-tabletop.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="display-xl" data-i18n="home.hero.title">Objek presisi untuk ruang yang tenang.</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="./assets/images/hero-sora-tabletop.jpg" alt="Komposisi meja limestone Sora Objects dengan lampu kuningan, keramik matte, dan objek meja" width="1408" height="768" fetchpriority="high" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `index.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.home.title` dan `meta.home.desc` di `assets/js/translations.js`.

---

### 2. `pages/tentang.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/tentang.html`
- **Penanda pencarian Ctrl+F**: `<title>Tentang Brand — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Tentang Brand — Sora Objects</title>
  <meta name="description" content="Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Tentang Brand — Sora Objects" />
  <meta property="og:description" content="Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-furniture-gallery.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Brand — Sora Objects" />
  <meta name="twitter:description" content="Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-furniture-gallery.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Tentang Brand — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Tentang Brand — Sora Objects" />
  <meta property="og:description" content="Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/tentang.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/studio-furniture-gallery.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Brand — Sora Objects" />
  <meta name="twitter:description" content="Pelajari filosofi desain minimalis, proses kurasi material, nilai pengerjaan, dan profil studio Sora Objects." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/studio-furniture-gallery.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="about.title">Tentang Sora Objects</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/studio-furniture-gallery.jpg" alt="Ruang galeri studio Sora Objects menampilkan bangku oak asap dan rak baja hitam" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/tentang.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.about.title` dan `meta.about.desc` di `assets/js/translations.js`.

---

### 3. `pages/kategori-produk.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/kategori-produk.html`
- **Penanda pencarian Ctrl+F**: `<title>Kategori Produk — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Kategori Produk — Sora Objects</title>
  <meta name="description" content="Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Kategori Produk — Sora Objects" />
  <meta property="og:description" content="Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-lighting-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kategori Produk — Sora Objects" />
  <meta name="twitter:description" content="Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-lighting-duo.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Kategori Produk — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/kategori-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Kategori Produk — Sora Objects" />
  <meta property="og:description" content="Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/kategori-produk.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/studio-lighting-duo.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kategori Produk — Sora Objects" />
  <meta name="twitter:description" content="Jelajahi 4 kategori utama objek ruang Sora Objects: pencahayaan, wadah meja, furnitur kayu, dan aksesori kuningan." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/studio-lighting-duo.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="cat.title">Kategori Produk</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/studio-lighting-duo.jpg" alt="Kategori pencahayaan Sora Objects: lampu kubah kuningan dan sconce kaca opal" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/kategori-produk.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.categories.title` dan `meta.categories.desc` di `assets/js/translations.js`.

---

### 4. `pages/katalog-produk.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/katalog-produk.html`
- **Penanda pencarian Ctrl+F**: `<title>Katalog Produk — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Katalog Produk — Sora Objects</title>
  <meta name="description" content="Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Katalog Produk — Sora Objects" />
  <meta property="og:description" content="Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/product-lamp-dome.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Produk — Sora Objects" />
  <meta name="twitter:description" content="Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/product-lamp-dome.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Katalog Produk — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/katalog-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Katalog Produk — Sora Objects" />
  <meta property="og:description" content="Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/katalog-produk.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/product-lamp-dome.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Produk — Sora Objects" />
  <meta name="twitter:description" content="Katalog lengkap 12 objek ruang Sora Objects dengan filter kategori, SKU, estimasi harga, dan akses detail spesifikasi." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/product-lamp-dome.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="catalog.title">Katalog Produk</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/product-lamp-dome.jpg" alt="SO-L01 Sora Objects" loading="lazy" data-i18n-alt="p.l01.name" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/katalog-produk.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.catalog.title` dan `meta.catalog.desc` di `assets/js/translations.js`.

---

### 5. `pages/detail-produk.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/detail-produk.html`
- **Penanda pencarian Ctrl+F**: `<title>Detail Produk & Spesifikasi — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Detail Produk & Spesifikasi — Sora Objects</title>
  <meta name="description" content="Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Detail Produk & Spesifikasi — Sora Objects" />
  <meta property="og:description" content="Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/product-lamp-dome.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Produk & Spesifikasi — Sora Objects" />
  <meta name="twitter:description" content="Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/product-lamp-dome.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Detail Produk & Spesifikasi — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/detail-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Detail Produk & Spesifikasi — Sora Objects" />
  <meta property="og:description" content="Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/detail-produk.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/product-lamp-dome.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Produk & Spesifikasi — Sora Objects" />
  <meta name="twitter:description" content="Lihat spesifikasi teknis, dimensi, pilihan material, varian warna, dan panduan perawatan objek unggulan Sora Objects." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/product-lamp-dome.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="det.title">Detail Produk</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img id="pdpImg" src="../assets/images/product-lamp-dome.jpg" alt="Detail Lampu Meja Kubah Kuningan Sora Objects" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/detail-produk.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.detail.title` dan `meta.detail.desc` di `assets/js/translations.js`.

---

### 6. `pages/koleksi-varian.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/koleksi-varian.html`
- **Penanda pencarian Ctrl+F**: `<title>Koleksi & Varian — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Koleksi & Varian — Sora Objects</title>
  <meta name="description" content="Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Koleksi & Varian — Sora Objects" />
  <meta property="og:description" content="Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-archive-grid.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Koleksi & Varian — Sora Objects" />
  <meta name="twitter:description" content="Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-archive-grid.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Koleksi & Varian — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/koleksi-varian.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Koleksi & Varian — Sora Objects" />
  <meta property="og:description" content="Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/material-archive-grid.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Koleksi & Varian — Sora Objects" />
  <meta name="twitter:description" content="Eksplorasi tiga seri koleksi musiman beserta pilihan material dan finishing: hitam ink, kuningan tua, kayu oak, dan keramik ivory." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/material-archive-grid.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="col.title">Koleksi & Varian</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/studio-tableware-set.jpg" alt="Koleksi Seri Hara keramik matte Sora Objects" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/koleksi-varian.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.collections.title` dan `meta.collections.desc` di `assets/js/translations.js`.

---

### 7. `pages/produk-unggulan.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/produk-unggulan.html`
- **Penanda pencarian Ctrl+F**: `<title>Produk Unggulan — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Produk Unggulan — Sora Objects</title>
  <meta name="description" content="Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Produk Unggulan — Sora Objects" />
  <meta property="og:description" content="Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-desk-brass.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Produk Unggulan — Sora Objects" />
  <meta name="twitter:description" content="Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-desk-brass.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Produk Unggulan — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/produk-unggulan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Produk Unggulan — Sora Objects" />
  <meta property="og:description" content="Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/produk-unggulan.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/studio-desk-brass.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Produk Unggulan — Sora Objects" />
  <meta name="twitter:description" content="Empat objek prioritas Sora Objects pilihan studio lengkap dengan keunggulan material, perbandingan spesifikasi, dan rekomendasi penataan." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/studio-desk-brass.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="feat.title">Produk Unggulan</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/product-tray-brass.jpg" alt="SO-D01 Sora Objects" loading="lazy" data-i18n-alt="p.d01.name" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/produk-unggulan.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.featured.title` dan `meta.featured.desc` di `assets/js/translations.js`.

---

### 8. `pages/promo-penawaran.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/promo-penawaran.html`
- **Penanda pencarian Ctrl+F**: `<title>Promo & Penawaran — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Promo & Penawaran — Sora Objects</title>
  <meta name="description" content="Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Promo & Penawaran — Sora Objects" />
  <meta property="og:description" content="Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-desk-brass.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Promo & Penawaran — Sora Objects" />
  <meta name="twitter:description" content="Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-desk-brass.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Promo & Penawaran — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/promo-penawaran.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Promo & Penawaran — Sora Objects" />
  <meta property="og:description" content="Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/promo-penawaran.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/studio-desk-brass.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Promo & Penawaran — Sora Objects" />
  <meta name="twitter:description" content="Bundling objek meja, penawaran periode khusus, perbandingan harga satuan dan paket, serta status stok demonstrasi." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/studio-desk-brass.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="promo.title">Promo & Penawaran</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/studio-desk-brass.jpg" alt="Bundling Fokus Studio meja kerja kuningan Sora Objects" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/promo-penawaran.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.promos.title` dan `meta.promos.desc` di `assets/js/translations.js`.

---

### 9. `pages/panduan-pemesanan.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/panduan-pemesanan.html`
- **Penanda pencarian Ctrl+F**: `<title>Panduan Pemesanan & Kontak — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Panduan Pemesanan & Kontak — Sora Objects</title>
  <meta name="description" content="Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Panduan Pemesanan & Kontak — Sora Objects" />
  <meta property="og:description" content="Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-sora-tabletop.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Panduan Pemesanan & Kontak — Sora Objects" />
  <meta name="twitter:description" content="Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-sora-tabletop.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Panduan Pemesanan & Kontak — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/panduan-pemesanan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Panduan Pemesanan & Kontak — Sora Objects" />
  <meta property="og:description" content="Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/panduan-pemesanan.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/hero-sora-tabletop.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Panduan Pemesanan & Kontak — Sora Objects" />
  <meta name="twitter:description" content="Alur pemilihan objek, konfirmasi pembayaran manual, peta showroom demo, dan formulir permintaan pesanan frontend." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/hero-sora-tabletop.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="ord.title">Panduan Pemesanan</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/product-clock-ink.jpg" alt="Jam Meja Anodized Ink SO-D02 pada halaman panduan pemesanan" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/panduan-pemesanan.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.order.title` dan `meta.order.desc` di `assets/js/translations.js`.

---

### 10. `pages/pengiriman-pengembalian.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/pengiriman-pengembalian.html`
- **Penanda pencarian Ctrl+F**: `<title>Pengiriman & Pengembalian — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Pengiriman & Pengembalian — Sora Objects</title>
  <meta name="description" content="Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Pengiriman & Pengembalian — Sora Objects" />
  <meta property="og:description" content="Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-stoneware-steel.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengiriman & Pengembalian — Sora Objects" />
  <meta name="twitter:description" content="Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-stoneware-steel.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Pengiriman & Pengembalian — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/pengiriman-pengembalian.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Pengiriman & Pengembalian — Sora Objects" />
  <meta property="og:description" content="Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/pengiriman-pengembalian.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/material-stoneware-steel.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengiriman & Pengembalian — Sora Objects" />
  <meta name="twitter:description" content="Informasi area kirim, estimasi kurir, standar pengemasan kayu, ketentuan retur, dan FAQ interaktif Sora Objects." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/material-stoneware-steel.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="ship.title">Pengiriman & Pengembalian</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/material-stoneware-steel.jpg" alt="Sampel keramik ivory dan baja hitam untuk standar pengemasan aman" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/pengiriman-pengembalian.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.shipping.title` dan `meta.shipping.desc` di `assets/js/translations.js`.

---

### 11. `pages/galeri-produk.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/galeri-produk.html`
- **Penanda pencarian Ctrl+F**: `<title>Galeri Produk — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Galeri Produk — Sora Objects</title>
  <meta name="description" content="Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Galeri Produk — Sora Objects" />
  <meta property="og:description" content="Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-archive-grid.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri Produk — Sora Objects" />
  <meta name="twitter:description" content="Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/material-archive-grid.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Galeri Produk — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/galeri-produk.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Galeri Produk — Sora Objects" />
  <meta property="og:description" content="Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/galeri-produk.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/material-archive-grid.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri Produk — Sora Objects" />
  <meta name="twitter:description" content="Arsip visual 18 foto produk, studi material, dan detail pengerjaan Sora Objects dengan filter kategori dan lightbox layar penuh." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/material-archive-grid.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="gal.title">Galeri Produk</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/hero-sora-tabletop.jpg" alt="Komposisi meja limestone utama Sora Objects dengan lampu kuningan dan keramik" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/galeri-produk.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.gallery.title` dan `meta.gallery.desc` di `assets/js/translations.js`.

---

### 12. `pages/ulasan-pelanggan.html`

- **Lokasi folder dan nama file HTML**: Folder `pages/`: `pages/ulasan-pelanggan.html`
- **Penanda pencarian Ctrl+F**: `<title>Ulasan Pelanggan — Sora Objects</title>`
- **Instruksi posisi pemasangan kode**: Di dalam elemen `<head> ... </head>`, tepat di bawah baris `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` dan tepat di atas baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

**Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Ulasan Pelanggan — Sora Objects</title>
  <meta name="description" content="Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan-pelanggan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Ulasan Pelanggan — Sora Objects" />
  <meta property="og:description" content="Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan-pelanggan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-tableware-set.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Ulasan Pelanggan — Sora Objects" />
  <meta name="twitter:description" content="Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/studio-tableware-set.jpg" />
```

**Potongan kode HTML pengganti secara lengkap (contoh domain `https://soraobjects.co.id`):**
```html
  <title>[JUDUL SEO FINAL] Ulasan Pelanggan — Sora Objects</title>
  <meta name="description" content="[DESKRIPSI SEO FINAL 120–155 KARAKTER] Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://soraobjects.co.id/pages/ulasan-pelanggan.html" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sora Objects" />
  <meta property="og:title" content="Ulasan Pelanggan — Sora Objects" />
  <meta property="og:description" content="Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta property="og:url" content="https://soraobjects.co.id/pages/ulasan-pelanggan.html" />
  <meta property="og:image" content="https://soraobjects.co.id/assets/images/studio-tableware-set.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Ulasan Pelanggan — Sora Objects" />
  <meta name="twitter:description" content="Testimoni contoh arsitek, pemilik studio, dan kolektor interior yang memilih objek ruang Sora Objects." />
  <meta name="twitter:image" content="https://soraobjects.co.id/assets/images/studio-tableware-set.jpg" />
```

- **Kode yang boleh diubah**: Teks isi `<title>`, atribut `content` pada `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, URL domain `https://GANTI_DENGAN_DOMAIN_FINAL` pada `canonical`, `og:url`, `og:image`, `twitter:image`, serta `meta[name="robots"]` (`<meta name="robots" content="index, follow" />`) bila halaman ingin disembunyikan sementara (`noindex, nofollow`).
- **Kode yang tidak boleh diubah**: Struktur nama atribut (`rel="canonical"`, `property="og:*"`, `name="twitter:*"`), penulisan tag pembuka/penutup, serta baris `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />` dan pemanggilan CSS `style.css`.
- **Potongan `<h1>` saat ini (untuk referensi penyesuaian kata kunci utama):**
```html
<h1 class="page-title" data-i18n="rev.title">Ulasan Pelanggan</h1>
```
- **Potongan `<img>` representatif saat ini (pastikan `alt` akurat saat mengganti foto):**
```html
<img src="../assets/images/studio-tableware-set.jpg" alt="Set teko dan wadah keramik pada ruang pelanggan Sora Objects" loading="lazy" />
```
- **Langkah pemeriksaan setelah penggantian**:
  1. Simpan file `pages/ulasan-pelanggan.html` dengan encoding UTF-8.
  2. Buka di browser, tekan `Ctrl+U` (View Page Source), tekan `Ctrl+F` dan pastikan tidak ada lagi teks `GANTI_DENGAN_DOMAIN_FINAL`.
  3. Periksa tab browser menampilkan judul baru dan gambar `og:image` dapat diakses lewat URL HTTPS domain final.
  4. Jika judul atau deskripsi berubah, perbarui juga kunci `meta.reviews.title` dan `meta.reviews.desc` di `assets/js/translations.js`.

---

## Bagian B — Penggantian Data Terstruktur JSON-LD

### B1. `Organization` — `index.html`
- **Lokasi**: Root proyek `index.html`
- **Penanda Ctrl+F**: `"@type": "Organization"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum tag penutup `</head>`.

**Kode asli saat ini:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sora Objects",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "logo": "https://GANTI_DENGAN_DOMAIN_FINAL/favicon.svg",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-sora-tabletop.jpg",
  "email": "halo@soraobjects.example",
  "telephone": "+62-813-4567-8910",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Utara Raya No. 42",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12730",
    "addressCountry": "ID"
  }
}
  </script>
```

**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sora Objects",
  "url": "https://soraobjects.co.id/",
  "logo": "https://soraobjects.co.id/favicon.svg",
  "image": "https://soraobjects.co.id/assets/images/hero-sora-tabletop.jpg",
  "email": "sales@soraobjects.co.id",
  "telephone": "+62-811-0000-0000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Utara Raya No. 42",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12730",
    "addressCountry": "ID"
  }
}
  </script>
```
- **Boleh diubah**: Nilai `name`, `url`, `logo`, `image`, `email`, `telephone`, `streetAddress`, `addressLocality`, `postalCode`.
- **Tidak boleh diubah**: `"@context"`, `"@type"`, dan koma/tanda kutip JSON valid.
- **Pemeriksaan**: Uji URL di *Google Rich Results Test* setelah domain publik aktif.

### B2. `Product` — `pages/detail-produk.html`
- **Lokasi**: Folder `pages/detail-produk.html`
- **Penanda Ctrl+F**: `"@type": "Product"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum tag penutup `</head>`.

**Kode asli saat ini:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Lampu Meja Kubah Kuningan",
  "sku": "SO-L01",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/product-lamp-dome.jpg",
  "description": "Siluet kubah melengkung pada batang silinder ramping memantulkan cahaya hangat langsung ke permukaan meja kerja atau nakas.",
  "brand": {
    "@type": "Brand",
    "name": "Sora Objects"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "IDR",
    "price": "2450000",
    "availability": "https://schema.org/InStock",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html?sku=SO-L01"
  }
}
  </script>
```

**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Lampu Meja Kubah Kuningan",
  "sku": "SO-L01",
  "image": "https://soraobjects.co.id/assets/images/product-lamp-dome.jpg",
  "description": "Siluet kubah melengkung pada batang silinder ramping memantulkan cahaya hangat langsung ke permukaan meja kerja atau nakas.",
  "brand": {
    "@type": "Brand",
    "name": "Sora Objects"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "IDR",
    "price": "2450000",
    "availability": "https://schema.org/InStock",
    "url": "https://soraobjects.co.id/pages/detail-produk.html?sku=SO-L01"
  }
}
  </script>
```
- **Boleh diubah**: `name`, `sku`, `image`, `description`, `price`, `availability`, `url`.
- **Tidak boleh diubah**: Struktur properti JSON-LD `@context`, `@type`, `offers`, dan `priceCurrency` (`"IDR"` untuk rupiah).
- **Pemeriksaan**: Pastikan nilai `price` berupa angka tanpa titik atau huruf (contoh: `"2450000"`).

### B3. `FAQPage` — `pages/pengiriman-pengembalian.html`
- **Lokasi**: Folder `pages/pengiriman-pengembalian.html`
- **Penanda Ctrl+F**: `"@type": "FAQPage"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum tag penutup `</head>`.

**Kode asli saat ini:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah website ini memiliki pembayaran online langsung?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tidak. Seluruh pemesanan demo melalui alur permintaan dan konfirmasi manual WhatsApp atau transfer bank resmi studio."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana cara merawat permukaan kuningan tua?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lap dengan kain kering lembut secara berkala. Hindari cairan pembersih asam agar patina alami kuningan tetap merata."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah keramik tahan terhadap minuman panas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya. Teko dan cangkir seri Hara dibakar pada suhu tinggi dan aman untuk teh maupun kopi panas, namun hindari perubahan suhu mendadak."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia kotak sampel untuk arsitek atau desainer interior?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Kotak Arsip 4 Material (SO-M01) memuat sampel kuningan tua, oak asap, keramik ivory, dan baja hitam untuk presentasi klien."
      }
    }
  ]
}
  </script>
```

**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah website ini memiliki pembayaran online langsung?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tidak. Seluruh pemesanan demo melalui alur permintaan dan konfirmasi manual WhatsApp atau transfer bank resmi studio."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana cara merawat permukaan kuningan tua?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lap dengan kain kering lembut secara berkala. Hindari cairan pembersih asam agar patina alami kuningan tetap merata."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah keramik tahan terhadap minuman panas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya. Teko dan cangkir seri Hara dibakar pada suhu tinggi dan aman untuk teh maupun kopi panas, namun hindari perubahan suhu mendadak."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia kotak sampel untuk arsitek atau desainer interior?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Kotak Arsip 4 Material (SO-M01) memuat sampel kuningan tua, oak asap, keramik ivory, dan baja hitam untuk presentasi klien."
      }
    }
  ]
}
  </script>
```
- **Boleh diubah**: Teks `name` (pertanyaan) dan `text` (jawaban) — wajib sama persis dengan isi FAQ yang tampil di halaman.
- **Tidak boleh diubah**: Struktur array `mainEntity` dan `acceptedAnswer`.
- **Pemeriksaan**: Validasi JSON valid di validator Schema.org tanpa error sintaks.

---

## Bagian C — Penggantian `sitemap.xml` & `robots.txt`

### C1. `sitemap.xml`
- **Lokasi**: Root proyek `sitemap.xml`
- **Penanda Ctrl+F**: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan**: Ganti seluruh isi file `sitemap.xml`.

**Kode asli:**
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
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan-pelanggan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

**Kode pengganti (contoh domain `https://soraobjects.co.id`):**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://soraobjects.co.id/</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/tentang.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/kategori-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/katalog-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/detail-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/koleksi-varian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/produk-unggulan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/promo-penawaran.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/panduan-pemesanan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/pengiriman-pengembalian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/galeri-produk.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://soraobjects.co.id/pages/ulasan-pelanggan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
- **Pemeriksaan**: Buka `https://domain-anda/sitemap.xml` di browser, pastikan XML tampil rapi tanpa error parsing.

### C2. `robots.txt`
- **Lokasi**: Root proyek `robots.txt`
- **Penanda Ctrl+F**: `Sitemap:`
- **Posisi pemasangan**: Ganti seluruh isi file `robots.txt`.

**Kode asli:**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

**Kode pengganti (contoh domain `https://soraobjects.co.id`):**
```text
User-agent: *
Allow: /

Sitemap: https://soraobjects.co.id/sitemap.xml
```
- **Pemeriksaan**: Pastikan URL `Sitemap:` bisa diakses publik tanpa redirect 404.

---

## Bagian D — Sinkronisasi Metadata Dwibahasa (`assets/js/translations.js`)

Karena halaman ini mendukung pergantian bahasa **ID / EN**, JavaScript akan memperbarui `document.title` dan `meta[name="description"]` berdasarkan kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` saat pengunjung menekan tombol bahasa.

- **Lokasi**: `assets/js/translations.js`
- **Penanda Ctrl+F**: `/* Meta per page */`
- **Yang boleh diubah**: Nilai string setelah tanda titik dua (`:`) pada masing-masing kunci `meta.home.title` s.d. `meta.reviews.desc` di blok `id:` dan `en:`.
- **Yang tidak boleh diubah**: Nama kunci (`"meta.home.title"`, dst.) serta tanda kutip dan koma JS.
- **Pemeriksaan**: Muat ulang halaman, klik tombol `EN` lalu `ID`, pastikan judul tab browser ikut berubah dan tidak ada error di tab Console (`F12`).

---

## Bagian E — Daftar Lengkap 18 File Gambar (`assets/images/`)

Ganti foto dengan mempertahankan nama file persis di bawah ini agar seluruh 12 halaman dan galeri tetap tampil tanpa gambar putus:

| No | Nama File | Kategori | Peran / SKU |
|---:|---|---|---|
| 01 | `hero-sora-tabletop.jpg` | studio | Komposisi meja limestone utama Sora Objects dengan lampu kuningan dan keramik |
| 02 | `studio-lighting-duo.jpg` | studio | Duo pencahayaan kuningan tua dan kaca opal Seri Kengo |
| 03 | `studio-tableware-set.jpg` | studio | Set wadah keramik matte dan ritual teh Seri Hara |
| 04 | `studio-furniture-gallery.jpg` | studio | Vinyet galeri bangku oak asap dan rak baja hitam Seri Maru |
| 05 | `studio-desk-brass.jpg` | studio | Tata meja kerja aksesori kuningan presisi Sora Objects |
| 06 | `material-archive-grid.jpg` | studio | Arsip empat material standar: kuningan, oak asap, keramik ivory, dan baja hitam |
| 07 | `product-vessel-ink.jpg` | product | Vas Stoneware Monolit hitam ink SO-T03 |
| 08 | `product-candle-oak.jpg` | product | Blok Lilin Oak Asap dengan baki kuningan SO-L03 |
| 09 | `product-lamp-dome.jpg` | product | Lampu Meja Kubah Kuningan SO-L01 |
| 10 | `product-sconce-globe.jpg` | product | Lampu Sconce Globe Opal baja hitam SO-L02 |
| 11 | `product-teapot-ivory.jpg` | product | Set Teko Keramik Ivory berbintik matte SO-T01 |
| 12 | `product-carafe-ink.jpg` | product | Karafe Tuang Matte Ink dengan tatakan kuningan SO-T02 |
| 13 | `product-stool-oak.jpg` | product | Bangku Rendah Mortise Oak solid SO-F01 |
| 14 | `product-shelf-brass.jpg` | product | Rak Baja kantilever dan penahan buku kuningan SO-F02 |
| 15 | `product-tray-brass.jpg` | product | Baki Pena Kuningan Mesin dan pemberat kertas SO-D01 |
| 16 | `product-clock-ink.jpg` | product | Jam Meja Anodized Ink berjarum kuningan SO-D02 |
| 17 | `material-brass-oak.jpg` | material | Studi permukaan kuningan tua sikat dan kayu oak asap |
| 18 | `material-stoneware-steel.jpg` | material | Studi permukaan keramik ivory berbintik dan baja hitam matte |

## Bagian F — Penggantian Kontak, WhatsApp & Harga

1. **Nomor WhatsApp**: Ubah `const WA_NUMBER = "6281345678910";` di `assets/js/main.js` serta cari (`Ctrl+F`) `6281345678910` di seluruh file HTML.
2. **Email & Alamat**: Cari `halo@soraobjects.example` dan `Jl. Kemang Utara Raya No. 42` di seluruh file HTML dan `assets/js/translations.js`.
3. **Harga Produk**: Perbarui di `pages/katalog-produk.html`, `pages/produk-unggulan.html`, `pages/promo-penawaran.html`, `PRODUCT_DATA` (`assets/js/main.js`), dan `<select id="inqSku">` di `pages/panduan-pemesanan.html`.
