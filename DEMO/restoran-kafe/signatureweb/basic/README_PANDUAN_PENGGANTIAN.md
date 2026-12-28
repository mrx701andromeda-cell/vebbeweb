# README_PANDUAN_PENGGANTIAN — Mori Table (D074 · Signature Web Basic)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Mori Table** menjadi website resmi pelanggan. Seluruh lokasi file dan potongan kode HTML/JS di bawah diambil langsung dari versi final di dalam folder `MORI_TABLE_WEBSITE/`.

**Keterangan Status yang Digunakan:**
- **WAJIB DIGANTI / WAJIB DIISI** — berisi data contoh/demo atau placeholder yang harus diganti sebelum publikasi.
- **OPSIONAL / JIKA DIMILIKI PELANGGAN** — diganti bila pelanggan memiliki kebutuhan atau aset tersebut.
- **SUDAH DIKONFIGURASI** — sudah terpasang dan berfungsi secara lokal/frontend.
- **BUTUH PIHAK KETIGA** — memerlukan akun, akses, hosting, atau layanan eksternal.
- **TIDAK DIGUNAKAN** — tidak termasuk dalam website statis Signature Web Basic ini.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---------------|--------|---------------------------|--------------------|----------------------------------|----------------------|
| Nama brand, telepon, email, WhatsApp, Instagram, Maps, placeholder domain | WAJIB DIGANTI | Nama resmi brand, no. WA `628...`, email resmi, username IG, tautan Google Maps, domain final | `assets/js/translations.js` (`window.MORI_CONFIG`) + seluruh 8 file HTML | Ubah nilai di `window.MORI_CONFIG`, lalu jalankan *Find & Replace* di seluruh file HTML untuk `Mori Table`, `6281234567890`, `+62 812-3456-7890`, `halo@moritable.example`, `moritable.jkt`, dan `https://moritable.example` | Buka semua halaman, cek header, footer, tombol WA, IG, dan sumber HTML (`Ctrl+U`) |
| Logo monogram SVG header & footer | OPSIONAL | File SVG logo pelanggan atau monogram baru | `index.html`, `pages/*.html` (elemen `.brand-mark svg` & `.footer-brand svg`), `assets/icons/monogram.svg` | Ganti kode `<svg>...</svg>` dengan logo pelanggan atau `<img src="...">` (pakai path `./` di `index.html` dan `../` di `pages/*.html`) | Cek tampilan logo di header desktop, drawer mobile, dan footer |
| Favicon browser | WAJIB DIGANTI | File SVG/PNG persegi (mis. `64×64` px) | `favicon.svg` + `<link rel="icon">` di 8 file HTML | Timpa file `favicon.svg` dengan logo persegi pelanggan | Buka halaman di browser dan cek ikon tab |
| Palet warna & tipografi | OPSIONAL | Kode warna HEX brand & pilihan Google Fonts | `assets/css/style.css` (`:root`), `<link href="https://fonts.googleapis.com/...">` di 8 file HTML | Ubah variabel `--ivory`, `--ink`, `--brass`, `--brass-deep`, `--brass-light` di `style.css` | Cek kontras teks di layar desktop & HP |
| Label demo & kode katalog footer | WAJIB DIGANTI | Konfirmasi apakah label demo dihapus saat rilis | 8 file HTML (`.footer-bottom` → `D074 · Signature Web Basic`), `index.html` & `pages/fasilitas.html` (`ui.demoBadge`) | Hapus atau ganti teks `D074 · Signature Web Basic` dan sesuaikan catatan hak cipta `footer.rights` di `assets/js/translations.js` | Cek bagian bawah footer dan kotak form di semua halaman |

---

## 2. Seluruh Konten Website & Data Khusus Kategori (Restoran & Kafe)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---------------|--------|---------------------------|--------------------|----------------------------------|----------------------|
| Seluruh copy antarmuka, judul, subjudul, paragraf, CTA, FAQ, testimoni contoh | WAJIB DIGANTI | Copy resmi dalam **Bahasa Indonesia** dan **Bahasa Inggris** | `assets/js/translations.js` (`window.MORI_I18N.id` dan `window.MORI_I18N.en`) | Ubah nilai teks pada kunci yang sesuai di kedua objek (`id` & `en`). Jangan hapus nama kunci (`'home.heroTitle'`, dll.) | Buka setiap halaman, tekan tombol `ID` dan `EN`, pastikan tidak ada teks lama atau kosong |
| Daftar Menu Makanan, harga, label populer & **alergen** | WAJIB DIGANTI | Nama menu, kategori, deskripsi, harga final, label populer, **informasi alergen terverifikasi** | `pages/menu-makanan.html` (`#food-list` dan atribut `data-cat`), `assets/js/translations.js` (`food.f1*` s/d `food.f10*`) | Edit teks di `translations.js` **dan** sesuaikan teks default di HTML agar SEO statis ikut akurat | Klik semua filter kategori makanan (`Semua`, `Pembuka`, `Hidangan Utama`, `Mangkuk & Pasta`, `Penutup`) dan cek jumlah counter |
| Detail Menu (komposisi, porsi, kepedasan, add-on, pairing) | WAJIB DIGANTI | Data resep ringkas, gramasi porsi, level pedas, daftar alergen, harga tambahan, rekomendasi minuman | `assets/js/translations.js` (`window.MORI_DISH_DETAILS`) | Ubah field `basePrice`, `tag`, `name`, `desc`, `portion`, `spice`, `allergen`, `prepTime`, `ingredients`, `addons`, `pairing` untuk `salmon`, `miso`, `pasta`, `hojicha` | Buka `pages/detail-menu.html`, klik 4 tab hidangan, centang tambahan, cek subtotal & tautan WA |
| Menu Minuman, ukuran & toggle Panas/Dingin | WAJIB DIGANTI | Nama minuman, kategori (`tea`/`coffee`/`botanical`), harga panas, harga dingin, ukuran gelas | `pages/menu-minuman.html` (`data-hot-price`, `data-iced-price`, `data-only-iced`) & `assets/js/translations.js` (`drink.*`) | Perbarui angka harga pada atribut `data-hot-price`/`data-iced-price` (tanpa titik/Rp) dan teks deskripsi di `translations.js` | Klik tombol `Panas` dan `Dingin`, pastikan harga & keterangan ukuran berubah tepat |
| Paket, Promo Musiman & Syarat Promo | WAJIB DIGANTI | Nama paket, rincian isi, harga, jam/hari berlaku, periode promo, syarat ketentuan | `index.html`, `pages/paket-promo.html`, `assets/js/translations.js` (`home.p1*`–`p3*`, `promo.*`) | Ubah teks ID/EN di `translations.js` dan fallback HTML | Cek tampilan kartu paket dan buka seluruh item accordion syarat promo |
| Suasana & Area + Kapasitas Kursi | WAJIB DIGANTI | Nama zona, kapasitas kursi, luas area, ketersediaan colokan listrik | `pages/suasana-area.html`, `assets/js/translations.js` (`space.*`) | Edit teks & kapasitas asli pada kedua bahasa | Cek kesesuaian angka kursi antara Hero Beranda (`46 Kursi`) dan halaman Suasana |
| Fasilitas Restoran & Pembayaran | WAJIB DIGANTI | Verifikasi Wi-Fi, parkir, kursi bayi, akses kursi roda, pembayaran, musala | `pages/fasilitas.html`, `assets/js/translations.js` (`fac.*`) | Sesuaikan teks setiap kartu fasilitas; hapus atau ganti jika tidak tersedia di lokasi asli | Buka `pages/fasilitas.html` dan cek tampilan ID & EN |
| Testimoni / Catatan Tamu | WAJIB DIGANTI | Ulasan asli yang disetujui tamu (bukan ulasan fiktif) | `index.html` (section `05. Catatan Tamu`), `assets/js/translations.js` (`home.q1*`–`q3*`) | Ganti kutipan, nama, dan peran pemberi ulasan asli | Pastikan tidak ada label `Contoh Ulasan` yang tertinggal saat rilis |

---

## 3. Foto & Aset Visual (Tepat 10 Foto)

Semua gambar tersimpan di `assets/images/`. Rekomendasi format: JPG/WebP terkompresi (ideal ≤ 200 KB per foto) dengan rasio yang cocok agar tidak terpotong aneh. **Penting:** Untuk menjaga lisensi komersial, ganti seluruh foto demo dengan foto milik pelanggan atau foto stok berlisensi yang telah diverifikasi pemilik bisnis.

| No | Nama File Aktual | Fungsi / Penempatan | Dimensi Aktual | Status |
|----|------------------|---------------------|----------------|--------|
| 01 | `assets/images/01-hero-mori-table.jpg` | Hero Beranda, Galeri `01/10`, OG Image Beranda | `1376 × 768` (landscape) | WAJIB DIGANTI |
| 02 | `assets/images/02-signature-salmon-yuzu.jpg` | Featured Menu Beranda, Menu Makanan, Detail Menu (`salmon`), OG Detail | `676 × 768` (portrait) | WAJIB DIGANTI |
| 03 | `assets/images/03-signature-miso-rice-bowl.jpg` | Featured Menu Beranda, Tentang Restoran, Detail Menu (`miso`), OG Tentang | `676 × 768` (portrait) | WAJIB DIGANTI |
| 04 | `assets/images/04-menu-truffle-pasta.jpg` | Menu Makanan, Galeri `04/10`, Detail Menu (`pasta`), OG Menu Makanan | `1200 × 896` (4:3) | WAJIB DIGANTI |
| 05 | `assets/images/05-menu-hojicha-dessert.jpg` | Featured Menu Beranda, Paket & Promo, Detail Menu (`hojicha`), OG Paket | `1200 × 896` (4:3) | WAJIB DIGANTI |
| 06 | `assets/images/06-drink-matcha-ceremonial.jpg` | Galeri `06/10`, Menu Minuman, OG Minuman | `676 × 768` (portrait) | WAJIB DIGANTI |
| 07 | `assets/images/07-area-indoor-lounge.jpg` | Filosofi Beranda, Area 01 Suasana & Area | `660 × 768` (portrait) | WAJIB DIGANTI |
| 08 | `assets/images/08-drink-yuzu-espresso-tonic.jpg` | Galeri `08/10`, Menu Minuman | `676 × 768` (portrait) | WAJIB DIGANTI |
| 09 | `assets/images/09-area-outdoor-terrace.jpg` | Galeri `09/10`, Area 02 Suasana & Area, OG Suasana | `668 × 768` (portrait) | WAJIB DIGANTI |
| 10 | `assets/images/10-area-private-dining.jpg` | Area 03 & Galeri `10/10` Suasana & Area, OG Fasilitas | `672 × 768` (portrait) | WAJIB DIGANTI |

Ikon UI (bukan foto): `favicon.svg`, `assets/icons/whatsapp.svg`, `assets/icons/arrow-up.svg`, `assets/icons/monogram.svg`.

---

## 4. Informasi Bisnis, Kontak, WhatsApp & Google Maps

| Item / Bagian | Status | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---------------|--------|--------------------|----------------|----------------|
| Nomor WhatsApp & pesan otomatis | WAJIB DIGANTI | `assets/js/translations.js` (`MORI_CONFIG.whatsappNumber`) & fallback `href="https://wa.me/6281234567890"` di seluruh 8 file HTML | Gunakan format internasional tanpa `+`, spasi, atau strip (contoh: `6281122334455`). Sesuaikan template pesan di `assets/js/main.js` (`data-wa-template`) bila perlu | Klik tombol WhatsApp mengambang, CTA paket, CTA Detail Menu, dan footer |
| Alamat, jam buka, telepon & email | WAJIB DIGANTI | `assets/js/translations.js` (`footer.address`, `footer.hours`, `home.locHoursVal`, `MORI_CONFIG.displayPhone`, `MORI_CONFIG.email`) serta teks statis `index.html` & `pages/fasilitas.html` | Perbarui semua lokasi agar identik dengan profil bisnis resmi | Pastikan teks tampil seragam di Beranda, Fasilitas, dan Footer ke-8 halaman |
| Google Maps embed & tautan arah | WAJIB DIGANTI | `index.html` & `pages/fasilitas.html` (`<iframe src="https://maps.google.com/maps?q=...">` dan `<a href="https://maps.google.com/?q=...">`), plus `MORI_CONFIG.mapsUrl` di `assets/js/translations.js` | Cari alamat di Google Maps → Bagikan → Sematkan peta → salin URL `src` iframe ke kedua file HTML | Muat ulang halaman `index.html` dan `pages/fasilitas.html`, cek pin peta |
| Media sosial Instagram | WAJIB DIGANTI | Footer 8 file HTML (`https://instagram.com/moritable.jkt`), `index.html` JSON-LD (`sameAs`), `assets/js/translations.js` (`footer.socialIg`, `MORI_CONFIG`) | Ganti username dan URL dengan akun resmi pelanggan | Klik tautan Instagram di footer |

---

## 5. Bahasa Indonesia (ID) & English (EN)

- **Lokasi kamus**: `assets/js/translations.js` (`window.MORI_I18N.id`, `window.MORI_I18N.en`, `window.MORI_GALLERY`, `window.MORI_DISH_DETAILS`).
- **Bahasa default**: Bahasa Indonesia (`id`), disimpan di `localStorage` dengan kunci `'mori_lang'`. Untuk mengubah bahasa default menjadi Inggris, ubah baris `var currentLang = 'id';` dan fallback `currentLang = 'id';` di awal `assets/js/main.js`.
- **Penting untuk SEO dwibahasa**: karena pergantian bahasa berlangsung di sisi klien pada URL yang sama, mesin pencari mengindeks metadata statis pada HTML (`lang="id"`). Oleh karena itu, **wajib mengganti teks SEO di file HTML sekaligus di `translations.js` (`seo.*`)**.

---

## 6. Panduan Penggantian SEO On-Page (Potongan Kode HTML Asli)

Setiap blok **KODE SAAT INI** di bawah disalin persis dari file final proyek ini. Pertahankan tag pembuka/penutup, atribut fungsi (`data-i18n`, `class`, `loading`, `width`, `height`, `src`), dan script JavaScript yang tidak terkait.

### A. Title Tag (`<title>`) — Semua 8 Halaman

#### 1) Halaman Beranda
- **File**: `index.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Mori Table — Restoran &amp; Kafe Kontemporer di Kemang</title>
```
KODE PENGGANTI:
```html
  <title>GANTI_NAMA_BRAND — Restoran &amp; Kafe di GANTI_KOTA</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (unik, sekitar 30–60 karakter). Jangan menghapus tag `<title>`. Perbarui juga kunci `'seo.home.title'` di `assets/js/translations.js`.  
Pemeriksaan: buka `index.html` di browser dan pastikan judul tab sesuai.

#### 2) Halaman Tentang
- **File**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Tentang Mori Table — Cerita, Filosofi &amp; Bahan Pilihan</title>
```
KODE PENGGANTI:
```html
  <title>Tentang GANTI_NAMA_BRAND — GANTI_RINGKASAN_SINGKAT</title>
```
Perbarui juga kunci `'seo.about.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/tentang.html`.

#### 3) Halaman Menu Makanan
- **File**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Menu Makanan — Mori Table Restoran &amp; Kafe</title>
```
KODE PENGGANTI:
```html
  <title>Menu Makanan — GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.food.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/menu-makanan.html`.

#### 4) Halaman Detail Menu
- **File**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Detail Menu Unggulan — Mori Table</title>
```
KODE PENGGANTI:
```html
  <title>Detail Menu Unggulan — GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.detail.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/detail-menu.html`.

#### 5) Halaman Menu Minuman
- **File**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Menu Minuman — Matcha, Kopi &amp; Infusi Botani | Mori Table</title>
```
KODE PENGGANTI:
```html
  <title>Menu Minuman — GANTI_KATEGORI_MINUMAN | GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.drink.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/menu-minuman.html`.

#### 6) Halaman Paket & Promo
- **File**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Paket &amp; Promo Musiman — Mori Table</title>
```
KODE PENGGANTI:
```html
  <title>Paket &amp; Promo — GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.promo.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/paket-promo.html`.

#### 7) Halaman Suasana & Area
- **File**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Suasana &amp; Area Makan — Mori Table</title>
```
KODE PENGGANTI:
```html
  <title>Suasana &amp; Area Makan — GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.space.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/suasana-area.html`.

#### 8) Halaman Fasilitas
- **File**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Fasilitas &amp; Lokasi Restoran — Mori Table</title>
```
KODE PENGGANTI:
```html
  <title>Fasilitas &amp; Lokasi — GANTI_NAMA_BRAND</title>
```
Perbarui juga kunci `'seo.facility.title'` di `assets/js/translations.js`. Pemeriksaan: cek tab browser saat membuka `pages/fasilitas.html`.

---

### B. Meta Description (`<meta name="description">`) — Semua 8 Halaman

#### 1) `index.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Nikmati hidangan musiman, matcha seremonial, dan ruang makan tenang beraksen kayu ek serta kuningan tua di Mori Table, Kemang Selatan.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BERANDA_120_160_KARAKTER">
```
Yang diubah: hanya nilai `content`. Perbarui juga `'seo.home.desc'` di `assets/js/translations.js`. Pemeriksaan: buka source halaman (`Ctrl+U`) dan pastikan muncul satu kali tanpa tanda kutip rusak.

#### 2) `pages/tentang.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Kenali cerita brand, filosofi kuliner berbasis keseimbangan, visi misi, dan jaringan petani lokal di balik dapur Mori Table.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG">
```
Perbarui juga `'seo.about.desc'` di `assets/js/translations.js`.

#### 3) `pages/menu-makanan.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Jelajahi kategori makanan Mori Table mulai dari pembuka, hidangan utama, mangkuk nabati, pasta harian, hingga penutup lengkap dengan info alergen.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MENU_MAKANAN">
```
Perbarui juga `'seo.food.desc'` di `assets/js/translations.js`.

#### 4) `pages/detail-menu.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Lihat komposisi bahan, porsi, tingkat kepedasan, pilihan tambahan, dan rekomendasi pairing untuk hidangan andalan Mori Table.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL_MENU">
```
Perbarui juga `'seo.detail.desc'` di `assets/js/translations.js`.

#### 5) `pages/menu-minuman.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Temukan rangkaian minuman panas dan dingin di Mori Table: Ceremonial Uji Matcha, Sparkling Yuzu Espresso Tonic, kopi seduh tangan, dan teh herbal.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MENU_MINUMAN">
```
Perbarui juga `'seo.drink.desc'` di `assets/js/translations.js`.

#### 6) `pages/paket-promo.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Pilihan paket makan siang, bundling sore, makan malam berdua, serta syarat dan periode promo berlaku di Mori Table.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET_PROMO">
```
Perbarui juga `'seo.promo.desc'` di `assets/js/translations.js`.

#### 7) `pages/suasana-area.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Kenali area indoor lounge tenang, teras taman semi-outdoor beratap kaca, hingga ruang makan privat linen berkapasitas 8 tamu.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_SUASANA_AREA">
```
Perbarui juga `'seo.space.desc'` di `assets/js/translations.js`.

#### 8) `pages/fasilitas.html` — Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
  <meta name="description" content="Informasi fasilitas lengkap Mori Table termasuk Wi-Fi, parkir, ruang keluarga, akses kursi roda, metode pembayaran, jam buka, dan peta lokasi.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
```
Perbarui juga `'seo.facility.desc'` di `assets/js/translations.js`.

---

### C. Canonical URL (`<link rel="canonical">`) — Semua 8 Halaman

Cari dengan Ctrl+F: `rel="canonical"`

| File Aktual | KODE SAAT INI | KODE PENGGANTI |
|-------------|---------------|----------------|
| `index.html` | `<link rel="canonical" href="https://moritable.example/index.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/index.html">` |
| `pages/tentang.html` | `<link rel="canonical" href="https://moritable.example/pages/tentang.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/tentang.html">` |
| `pages/menu-makanan.html` | `<link rel="canonical" href="https://moritable.example/pages/menu-makanan.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/menu-makanan.html">` |
| `pages/detail-menu.html` | `<link rel="canonical" href="https://moritable.example/pages/detail-menu.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-menu.html">` |
| `pages/menu-minuman.html` | `<link rel="canonical" href="https://moritable.example/pages/menu-minuman.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/menu-minuman.html">` |
| `pages/paket-promo.html` | `<link rel="canonical" href="https://moritable.example/pages/paket-promo.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/paket-promo.html">` |
| `pages/suasana-area.html` | `<link rel="canonical" href="https://moritable.example/pages/suasana-area.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/suasana-area.html">` |
| `pages/fasilitas.html` | `<link rel="canonical" href="https://moritable.example/pages/fasilitas.html">` | `<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/fasilitas.html">` |

Yang boleh diubah: hanya domain `moritable.example` menjadi domain HTTPS final pelanggan. Jangan menghapus `rel="canonical"`.  
Pemeriksaan: cek *View Page Source* pada setiap halaman dan pastikan mengarah ke URL halaman itu sendiri.

---

### D. Meta Robots (`<meta name="robots">`) — Identik di Semua 8 Halaman

File berlaku: `index.html`, `pages/tentang.html`, `pages/menu-makanan.html`, `pages/detail-menu.html`, `pages/menu-minuman.html`, `pages/paket-promo.html`, `pages/suasana-area.html`, `pages/fasilitas.html`.  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow">
```
KODE PENGGANTI (hanya jika ingin menyembunyikan halaman sementara saat staging):
```html
  <meta name="robots" content="noindex, nofollow">
```
Yang boleh diubah: nilai `content`. Untuk website produksi, pertahankan `index, follow` agar halaman dapat diindeks mesin pencari. Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat publikasi resmi.

---

### E. Open Graph (`og:*`) & F. Twitter/X Card (`twitter:*`)

#### Contoh lengkap pada `index.html` — Cari dengan Ctrl+F: `og:type`
KODE SAAT INI:
```html
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Mori Table">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="Mori Table — Restoran &amp; Kafe Kontemporer di Kemang">
  <meta property="og:description" content="Nikmati hidangan musiman, matcha seremonial, dan ruang makan tenang beraksen kayu ek serta kuningan tua di Mori Table, Kemang Selatan.">
  <meta property="og:url" content="https://moritable.example/index.html">
  <meta property="og:image" content="https://moritable.example/assets/images/01-hero-mori-table.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Mori Table — Restoran &amp; Kafe Kontemporer di Kemang">
  <meta name="twitter:description" content="Nikmati hidangan musiman, matcha seremonial, dan ruang makan tenang beraksen kayu ek serta kuningan tua di Mori Table, Kemang Selatan.">
  <meta name="twitter:image" content="https://moritable.example/assets/images/01-hero-mori-table.jpg">
```
KODE PENGGANTI:
```html
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="GANTI_JUDUL_HALAMAN">
  <meta property="og:description" content="GANTI_DESKRIPSI_HALAMAN">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-hero-mori-table.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_JUDUL_HALAMAN">
  <meta name="twitter:description" content="GANTI_DESKRIPSI_HALAMAN">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-hero-mori-table.jpg">
```
Catatan untuk 7 halaman lainnya di `pages/` (cari dengan Ctrl+F: `og:image`):
- `pages/tentang.html` → `og:image` & `twitter:image`: `https://moritable.example/assets/images/03-signature-miso-rice-bowl.jpg`
- `pages/menu-makanan.html` → `https://moritable.example/assets/images/04-menu-truffle-pasta.jpg`
- `pages/detail-menu.html` → `https://moritable.example/assets/images/02-signature-salmon-yuzu.jpg`
- `pages/menu-minuman.html` → `https://moritable.example/assets/images/06-drink-matcha-ceremonial.jpg`
- `pages/paket-promo.html` → `https://moritable.example/assets/images/05-menu-hojicha-dessert.jpg`
- `pages/suasana-area.html` → `https://moritable.example/assets/images/09-area-outdoor-terrace.jpg`
- `pages/fasilitas.html` → `https://moritable.example/assets/images/10-area-private-dining.jpg`

Ganti `https://moritable.example` dengan domain HTTPS final pada seluruh 8 file HTML agar URL preview gambar dapat diakses publik saat tautan dibagikan di WhatsApp, Instagram, LinkedIn, atau X.

---

### G. Heading Utama (`<h1>`) — Semua 8 Halaman

Pastikan hanya ada **satu `<h1>`** per halaman. Saat mengganti teks di HTML, perbarui pula kunci `data-i18n` terkait di `assets/js/translations.js` agar saat browser memuat JS, teks baru tidak tertimpa teks demo lama!

| File Aktual | Cari Ctrl+F | KODE SAAT INI | Kunci `translations.js` yang Wajib Ikut Diganti |
|-------------|-------------|---------------|------------------------------------------------|
| `index.html` | `class="hero-title hero-editorial-title"` | `<h1 class="hero-title hero-editorial-title" data-i18n-html="home.heroTitle">Meja tenang untuk <em>rasa musiman</em> dan jeda harian.</h1>` | `home.heroTitle` |
| `pages/tentang.html` | `data-i18n="about.title"` | `<h1 data-i18n="about.title">Dapur yang menghargai waktu, bahan, dan ketenangan.</h1>` | `about.title` |
| `pages/menu-makanan.html` | `data-i18n="food.title"` | `<h1 data-i18n="food.title">Sajian harian dengan rasa bersih dan tekstur berlapis.</h1>` | `food.title` |
| `pages/detail-menu.html` | `data-i18n="detail.title"` | `<h1 data-i18n="detail.title">Kenali komposisi dan pilihan tambahan setiap hidangan.</h1>` | `detail.title` |
| `pages/menu-minuman.html` | `data-i18n="drink.title"` | `<h1 data-i18n="drink.title">Seduhan tenang dari kebun teh Uji hingga biji kopi nusantara.</h1>` | `drink.title` |
| `pages/paket-promo.html` | `data-i18n="promo.title"` | `<h1 data-i18n="promo.title">Rangkaian paket bersantap untuk siang kerja hingga perayaan kecil.</h1>` | `promo.title` |
| `pages/suasana-area.html` | `data-i18n="space.title"` | `<h1 data-i18n="space.title">Tiga ruang dengan karakter cahaya dan akustik berbeda.</h1>` | `space.title` |
| `pages/fasilitas.html` | `data-i18n="fac.title"` | `<h1 data-i18n="fac.title">Kenyamanan praktis untuk setiap kunjungan Anda.</h1>` | `fac.title` |

KODE PENGGANTI (contoh pada `index.html`):
```html
<h1 class="hero-title hero-editorial-title" data-i18n-html="home.heroTitle">GANTI_JUDUL_UTAMA_ANDA <em>GANTI_KATA_AKSEN</em>.</h1>
```
Jangan menghapus atribut `data-i18n` atau `data-i18n-html` jika fitur dwibahasa tetap dipakai.  
Pemeriksaan: muat ulang halaman dan uji tombol `ID` serta `EN`.

---

### H. Gambar & Alt Text (`<img>`) — Contoh Aktual

- **File**: `index.html` — Cari dengan Ctrl+F: `01-hero-mori-table.jpg`
KODE SAAT INI:
```html
<img src="./assets/images/01-hero-mori-table.jpg" width="1376" height="768" data-i18n-alt="home.heroImgAlt" alt="Interior ruang makan utama Mori Table yang tenang dengan dinding gading, meja kayu ek gelap, dan cahaya matahari pagi.">
```
KODE PENGGANTI:
```html
<img src="./assets/images/01-hero-mori-table.jpg" width="1376" height="768" data-i18n-alt="home.heroImgAlt" alt="GANTI_DESKRIPSI_FOTO_RUANG_MAKAN_PELANGGAN">
```
Yang boleh diubah: nilai `alt` (dan `home.heroImgAlt` di `assets/js/translations.js`). Pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`. Untuk foto-foto di dalam Lightbox, ubah pula `title` dan `caption` di array `window.MORI_GALLERY` pada `assets/js/translations.js`.  
Pemeriksaan: cek gambar tampil normal dan inspect elemen (`F12`) memastikan atribut `alt` sesuai foto baru.

---

### I. Structured Data / JSON-LD (`application/ld+json`)

- **File**: `index.html` — Cari dengan Ctrl+F: `application/ld+json`
- Status pada 7 halaman lain di `pages/`: **TIDAK DIGUNAKAN** (schema utama restoran diletakkan pada halaman beranda).

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Mori Table",
    "description": "Restoran dan kafe kontemporer dengan hidangan musiman, matcha seremonial, dan ruang makan tenang di Kemang Selatan.",
    "url": "https://moritable.example/index.html",
    "image": "https://moritable.example/assets/images/01-hero-mori-table.jpg",
    "telephone": "+62-812-3456-7890",
    "email": "halo@moritable.example",
    "servesCuisine": ["Japanese Contemporary", "Seasonal", "Cafe"],
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan Raya No. 48",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "08:00",
        "closes": "22:00"
      }
    ],
    "hasMenu": "https://moritable.example/pages/menu-makanan.html",
    "sameAs": [
      "https://instagram.com/moritable.jkt"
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
    "name": "GANTI_NAMA_BRAND",
    "description": "GANTI_DESKRIPSI_SINGKAT_RESTORAN",
    "url": "https://GANTI_DOMAIN_FINAL/index.html",
    "image": "https://GANTI_DOMAIN_FINAL/assets/images/01-hero-mori-table.jpg",
    "telephone": "+62-GANTI_NOMOR_TELEPON",
    "email": "GANTI_EMAIL_RESMI",
    "servesCuisine": ["GANTI_JENIS_MASAKAN"],
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "GANTI_JAM_BUKA",
        "closes": "GANTI_JAM_TUTUP"
      }
    ],
    "hasMenu": "https://GANTI_DOMAIN_FINAL/pages/menu-makanan.html",
    "sameAs": [
      "https://instagram.com/GANTI_USERNAME_IG"
    ]
  }
  </script>
```
Aturan penting: jangan menambahkan rating/review fiktif. Pastikan JSON valid (tidak ada koma berlebih di akhir properti) lalu uji dengan *Schema Markup Validator* atau *Google Rich Results Test*.

---

### J. Favicon Tag — Semua 8 Halaman

- `index.html` — Cari Ctrl+F: `rel="icon"`
KODE SAAT INI:
```html
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
```
- `pages/*.html` (7 file) — Cari Ctrl+F: `rel="icon"`
KODE SAAT INI:
```html
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
KODE PENGGANTI: jika mengganti ke PNG, ubah `type="image/png"` dan nama file sesuai lokasi aktual.

---

### K. SEO Dinamis di JavaScript (`assets/js/translations.js`)

Saat pengunjung mengganti bahasa `ID` ↔ `EN`, `assets/js/main.js` otomatis memperbarui `<title>`, `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, dan `twitter:description` menggunakan kunci di `assets/js/translations.js`.

Cari dengan Ctrl+F di `assets/js/translations.js`: `'seo.home.title'`

KODE SAAT INI:
```javascript
    'seo.home.title': 'Mori Table — Restoran & Kafe Kontemporer di Kemang',
    'seo.home.desc': 'Nikmati hidangan musiman, matcha seremonial, dan ruang makan tenang beraksen kayu ek serta kuningan tua di Mori Table, Kemang Selatan.',
```
KODE PENGGANTI:
```javascript
    'seo.home.title': 'GANTI_NAMA_BRAND — Restoran & Kafe di GANTI_KOTA',
    'seo.home.desc': 'GANTI_DESKRIPSI_UNIK_HALAMAN_BERANDA',
```
Ulangi untuk seluruh kunci `seo.about.*`, `seo.food.*`, `seo.detail.*`, `seo.drink.*`, `seo.promo.*`, `seo.space.*`, dan `seo.facility.*` baik di blok `id:` maupun `en:`.

---

## 7. Technical SEO (`sitemap.xml` & `robots.txt`)

- **`sitemap.xml`** (Status: **WAJIB DIGANTI**): ganti seluruh `https://moritable.example` dengan domain HTTPS final dan perbarui `<lastmod>` bila ada revisi.
- **`robots.txt`** (Status: **WAJIB DIGANTI**): ganti baris `Sitemap: https://moritable.example/sitemap.xml` menjadi `Sitemap: https://GANTI_DOMAIN_FINAL/sitemap.xml`.
- **Google Search Console** (Status: **BUTUH PIHAK KETIGA**): setelah website online pada domain final, pemilik bisnis dapat memverifikasi domain di Search Console lalu mengirim URL `sitemap.xml`. Tidak ada klaim sudah terhubung.

## 8. Analytics, Keamanan, Privasi & Formulir

- **Google Analytics / GTM / Meta Pixel**: **TIDAK DIGUNAKAN** pada proyek ini.
- **Formulir Reservasi Demo** (`#demo-reservation-form` pada `index.html` dan `pages/fasilitas.html`): berstatus **FRONTEND-ONLY / BELUM AKTIF ke backend**. Formulir hanya melakukan validasi sisi klien lalu membuat ringkasan pesan dan tombol lanjut ke WhatsApp manual.
- **Keamanan & Privasi**: tidak ada API key, secret token, atau kredensial yang disimpan di file frontend. Pastikan hosting produksi mengaktifkan HTTPS/SSL. Jika pelanggan menambahkan kebijakan privasi tertulis, seluruh naskah legal wajib diperiksa oleh pemilik bisnis.

## 9. Domain, Hosting & Publikasi

- Domain `.com` belum termasuk paket. Hosting gratis berlaku 3 bulan sesuai dukungan penyedia pada spesifikasi paket.
- Saat berpindah ke domain final, periksa ulang: `sitemap.xml`, `robots.txt`, tag `canonical`, `og:url`, `og:image`, `twitter:image`, dan blok JSON-LD `Restaurant` di `index.html`.
- Unggah seluruh isi folder `MORI_TABLE_WEBSITE` ke direktori publik hosting (misalnya `public_html/`). Tidak perlu proses build/compile.
