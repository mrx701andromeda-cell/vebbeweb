# README — PANDUAN PENGGANTIAN (Merekala Website)

Panduan praktis untuk mengubah website demo **Merekala** menjadi website milik pelanggan.
Semua lokasi file di bawah sudah dicek terhadap folder `Merekala_WEBSITE` yang Anda terima.

**Arti status:**

| Status | Arti |
| --- | --- |
| **WAJIB DIGANTI** | Tidak boleh dipublikasikan apa adanya (data demo/fiktif). |
| **WAJIB DIISI** | Bagian kosong yang harus dilengkapi pemilik. |
| **OPSIONAL** | Boleh dibiarkan bila tidak dimiliki pelanggan. |
| **SUDAH DIKONFIGURASI** | Sudah berfungsi, cukup dicek. |
| **BUTUH PIHAK KETIGA** | Perlu akun/layanan eksternal. |
| **TIDAK DIGUNAKAN** | Tidak ada di website ini. |

> Semua teks Indonesia ada di file HTML. Semua teks Inggris ada di `assets/js/translations.js`.
> Setiap perubahan teks **harus dilakukan di dua tempat** agar kedua bahasa tetap sinkron.

---

## 1. Identitas dan branding

| Item | Status | Data yang disiapkan | Lokasi file | Cara mengganti | Cara memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nama brand "Merekala" | **WAJIB DIGANTI** (bila brand asli berbeda) | Nama brand final | `index.html`, 9 file di `pages/`, `favicon.svg`, `sitemap.xml`, `robots.txt`, `assets/js/translations.js` | Ctrl+F `Merekala` di setiap file, ganti dengan nama final. Di `index.html` nama muncul di `.brand-name` dan `.footer__wordmark`. | Cari ulang `Merekala` di seluruh folder; tidak boleh ada sisa kecuali di dokumen panduan ini. |
| Tagline header | **WAJIB DIGANTI** | Tagline 2–4 kata | Semua HTML: `<span class="brand-sub" data-i18n="brand.sub">Kriya Rumah · Yogyakarta</span>` | Ganti teks di HTML, lalu kunci `brand.sub` di `translations.js`. | Header di 10 halaman menampilkan tagline baru. |
| Logo teks / monogram | **OPSIONAL** | File logo (SVG disarankan) | `favicon.svg` dan SVG inline `.brand-mark` di setiap header | Ganti isi `favicon.svg`. Untuk header, ganti blok `<svg class="brand-mark" ...>...</svg>` (10 file). | Logo tampil tajam di header dan tab browser. |
| Favicon | **SUDAH DIKONFIGURASI** | — | `favicon.svg` (root) | Ganti file dengan nama sama. | Tab browser menampilkan ikon; tidak ada 404 `favicon.svg`. |
| Warna brand | **SUDAH DIKONFIGURASI** | Kode hex warna resmi (bila ada) | `assets/css/style.css` blok 1 `:root` | Ubah `--oxblood`, `--parchment`, `--gold`, `--ink`. Jangan mengubah nama variabel. | Muat ulang halaman; tombol, header, dan footer memakai warna baru. |
| Tipografi | **SUDAH DIKONFIGURASI** | — | `assets/css/style.css` (`--font-display`, `--font-body`, `--font-mono`) + tag `<link>` Google Fonts di 10 HTML | Ganti nama font di kedua tempat bila ingin font lain. | Teks judul memakai serif baru; tidak ada teks jatuh ke Times New Roman. |
| Nama demo/placeholder lain | **WAJIB DIGANTI** | — | Semua file | Cari `example.com`, `merekala.example`, `merekala.studio`, `MKR-112`, `MKLA-`. | Pencarian tidak menemukan sisa placeholder. |

---

## 2. Seluruh konten website

| Item | Status | Lokasi file | Cara mengganti |
| --- | --- | --- | --- |
| Hero Beranda | **WAJIB DIGANTI** | `index.html` (`.hero`) | Ganti `data-i18n="home.title1"`, `home.title2`, `home.lede`, `home.eyebrow`, lalu kunci yang sama di `translations.js`. |
| Tiga kartu kategori (Beranda) | **WAJIB DIGANTI** | `index.html` (`.category-card`) | Ubah judul, deskripsi, dan gambar. Kunci: `cat.keramik.*`, `cat.tenun.*`, `cat.kayu.*`. |
| Tiga produk pilihan (Beranda) | **WAJIB DIGANTI** | `index.html` (`.product-card`) | Ubah nama, harga, SKU, deskripsi. Kunci: `prod.*.name`, `prod.*.short`. |
| Empat keunggulan | **WAJIB DIGANTI** | `index.html` (`.feature-item`) | Kunci `why.1.*` sampai `why.4.*`. |
| Cerita atelier (Beranda) | **WAJIB DIGANTI** | `index.html` (`.split`) | Kunci `home.atelier.*`. |
| Testimoni | **WAJIB DIGANTI** | `index.html` (`.slider`) | Ganti nama, peran, dan kutipan pada `testi.1.*`, `testi.2.*`, `testi.3.*`. Jangan menampilkan testimoni yang tidak benar-benar diberikan pelanggan. |
| Cerita & nilai (Tentang) | **WAJIB DIGANTI** | `pages/tentang.html` | Kunci `about.story.*`, `about.value1.*`–`about.value3.*`. |
| Proses produksi (Tentang) | **WAJIB DIGANTI** | `pages/tentang.html` (`.timeline`) | Kunci `about.step1.*`–`about.step4.*`. |
| Statistik (Tentang) | **WAJIB DIGANTI** | `pages/tentang.html` (`.stat-row`) | Angka ditulis langsung di HTML (`6`, `40`, `4`, `2019`); label pada kunci `about.stat1`–`about.stat4`. |
| Empat kategori (Kategori) | **WAJIB DIGANTI** | `pages/kategori.html` | Kunci `cat.keramik.*`, `cat.tenun.*`, `cat.kayu.*`, `cat.anyaman.*`. |
| Enam produk (Katalog) | **WAJIB DIGANTI** | `pages/katalog.html` (`.catalog-grid`) | Ubah per kartu: gambar, nama, harga, SKU, deskripsi, `data-category`, `data-caption`. |
| Detail produk (Detail) | **WAJIB DIGANTI** | `pages/detail-produk.html` | Kunci `prod.vas.*`, `detail.*`, dan isi tabel spesifikasi. Ganti juga JSON-LD di `<head>`. |
| Tiga koleksi (Koleksi) | **WAJIB DIGANTI** | `pages/koleksi.html` | Kunci `koleksi.*`. |
| Tiga produk unggulan | **WAJIB DIGANTI** | `pages/unggulan.html` | Kunci `unggulan.*`. |
| Tiga paket promo | **WAJIB DIGANTI** | `pages/promo.html` | Kunci `promo.card1.*`–`promo.card3.*`; harga ditulis di HTML (`.price-amount`). |
| Alur pemesanan | **WAJIB DIGANTI** | `pages/panduan-pemesanan.html` | Kunci `guide.step1.*`–`guide.step4.*`. |
| FAQ (5 pertanyaan) | **WAJIB DIGANTI** | `pages/panduan-pemesanan.html` + JSON-LD | Kunci `faq.1.*`–`faq.5.*`. Bila pertanyaan diubah, ubah juga JSON-LD `FAQPage` di `<head>` agar tetap sama. |
| Area kirim & retur | **WAJIB DIGANTI** | `pages/pengiriman-retur.html` | Kunci `shipping.*`. |
| Footer (semua halaman) | **WAJIB DIGANTI** | 10 file HTML, blok `<footer class="footer">` | Kunci `footer.desc`, `footer.address`. |
| Microcopy tombol | **SUDAH DIKONFIGURASI** | Kunci `cta.*` di `translations.js` | Ubah bila perlu; pastikan versi ID di HTML ikut diubah. |

---

## 3. Foto, video, ikon, dan aset

| No | File aktual | Fungsi | Dipakai di | Rekomendasi penggantian |
| --- | --- | --- | --- | --- |
| 1 | `assets/images/hero-atelier.png` | Hero + `og:image` Beranda | `index.html` | Rasio 16:9, min. 1600×900 px. Juga dipakai sebagai gambar pratinjau sosial. |
| 2 | `assets/images/tentang-perajin.png` | Foto cerita brand | `pages/tentang.html` | Rasio 4:5 (potret), min. 1000×1250 px. |
| 3 | `assets/images/kategori-keramik.png` | Visual kategori | Beranda, Kategori | Rasio 4:3, min. 1200×900 px. |
| 4 | `assets/images/kategori-tenun.png` | Visual kategori | Beranda, Kategori | Rasio 4:3. |
| 5 | `assets/images/kategori-kayu.png` | Visual kategori | Beranda, Kategori | Rasio 4:3. |
| 6 | `assets/images/produk-mangkuk.png` | Foto produk | Beranda, Katalog, Koleksi, Detail | Rasio 4:5, min. 1000×1250 px. |
| 7 | `assets/images/produk-vas.png` | Foto produk | Beranda, Katalog, Detail, Unggulan | Rasio 4:5. |
| 8 | `assets/images/produk-selimut.png` | Foto produk | Beranda, Katalog, Koleksi, Detail, Unggulan | Rasio 4:5. |
| 9 | `assets/images/produk-nampan.png` | Foto produk | Katalog, Koleksi, Detail, Unggulan | Rasio 4:5. |
| 10 | `assets/images/produk-teko.png` | Foto produk | Katalog, Koleksi, Detail | Rasio 4:5. |
| 11 | `assets/images/produk-tas.png` | Foto produk | Katalog, Koleksi, Kategori anyaman | Rasio 4:5. |
| 12 | `assets/images/proses-tangan.png` | Proses produksi | Tentang, Panduan | Rasio 3:2, min. 1200×800 px. |
| 13 | `assets/images/interior-ruang.png` | Suasana ruang | Beranda, Promo, Pengiriman | Rasio 16:9. |
| 14 | `assets/images/detail-glaze.png` | Foto makro | Detail Produk (thumbnail) | Rasio 1:1. |

**Aturan penggantian foto:**

1. Nama file **harus tetap sama** (`produk-vas.png` dan seterusnya), atau ubah juga path di HTML dan CSS.
2. Simpan di `assets/images/`, jangan di folder lain.
3. Jumlah foto harus tetap **14** sesuai batas paket. Foto tambahan di luar batas dihitung pekerjaan tambahan.
4. Setelah mengganti, perbarui atribut `alt` di HTML **dan** kunci `img.*` di `translations.js`.
5. Ukuran atribut `width`/`height` di HTML sebaiknya disesuaikan dengan rasio foto baru agar tidak ada layout shift.

**Contoh mengganti alt text:**

File: `pages/katalog.html`
Cari dengan Ctrl+F: `img.prodVas`
KODE SAAT INI:
```html
<img src="../assets/images/produk-vas.png" width="1024" height="1280" alt="Vas stoneware tinggi berglasir oxblood dengan satu ranting kering" data-i18n-alt="img.prodVas" loading="lazy">
```
KODE PENGGANTI:
```html
<img src="../assets/images/produk-vas.png" width="1024" height="1280" alt="GANTI_DENGAN_DESKRIPSI_FOTO_PRODUK" data-i18n-alt="img.prodVas" loading="lazy">
```
Yang diganti: hanya nilai `alt`. Jangan menghapus `src`, `width`, `height`, `data-i18n-alt`, atau `loading`.
Pemeriksaan: buka halaman, klik kanan gambar → Inspect, pastikan `alt` baru muncul.

**Ikon:** seluruh ikon adalah SVG inline di HTML (WhatsApp, Instagram, TikTok, panah, tombol tutup). Tidak ada file ikon terpisah dan tidak ada folder `assets/icons/`.

**Video:** **TIDAK DIGUNAKAN** pada website ini.

**Lisensi aset:** seluruh foto pada demo ini dihasilkan khusus untuk demo (bukan stok berlisensi pihak ketiga). Saat mengganti dengan foto pelanggan, pastikan hak pakai foto tersebut jelas. Jangan memakai foto dari internet tanpa izin.

---

## 4. Informasi bisnis dan kontak

| Item | Status | Nilai saat ini (demo) | Lokasi file | Cara mengganti |
| --- | --- | --- | --- | --- |
| Nomor WhatsApp | **WAJIB DIGANTI** | `6281234567890` / tampil `+62 812-3456-7890` | 10 file HTML: tautan `https://wa.me/6281234567890` dan atribut `data-wa-number="6281234567890"` | Ganti **semua** kemunculan. Format internasional tanpa `+`, spasi, atau tanda hubung. |
| Email | **WAJIB DIGANTI** | `halo@merekala.example` | Footer 10 halaman + `pages/panduan-pemesanan.html` | Ganti `href="mailto:..."` dan teks yang tampak. |
| Alamat | **WAJIB DIGANTI** | `Jl. Prawirotaman No. 24, Yogyakarta 55153` | Footer 10 halaman (kunci `footer.address`) + halaman Panduan | Ganti teks Indonesia di HTML, kunci `footer.address` di `translations.js`. |
| Jam operasional | **WAJIB DIGANTI** | `Senin–Sabtu, 10.00–17.00 WIB` | `pages/panduan-pemesanan.html` (kunci `guide.info.hours`) | Ganti di HTML + kamus. |
| Google Maps | **WAJIB DIGANTI** | Pencarian `Jl. Prawirotaman No. 24, Yogyakarta` | `pages/panduan-pemesanan.html` (`<iframe>` + tombol "Buka di Google Maps") | Ganti bagian `q=...` pada `src` iframe dan `query=` pada tautan. Spasi ditulis `%20`. |
| Instagram | **WAJIB DIGANTI** | `https://www.instagram.com/merekala.studio` | `social-row` di 10 file HTML | Ganti `href`, `aria-label`, dan kunci `social.ig`. |
| TikTok | **WAJIB DIGANTI** | `https://www.tiktok.com/@merekala.studio` | `social-row` di 10 file HTML | Ganti `href`, `aria-label`, dan kunci `social.tt`. |
| Facebook / YouTube / LinkedIn | **TIDAK DIGUNAKAN** | — | — | Tambahkan tautan baru di `.social-row` bila dimiliki pelanggan. |
| Nomor telepon darurat | **TIDAK DIGUNAKAN** | — | — | — |

**Pemeriksaan:** buka setiap halaman, klik tautan WhatsApp (ponsel), email, dan media sosial. Pastikan semuanya mengarah ke akun/nomor asli, termasuk pada tampilan mobile.

---

## 5. Data khusus kategori — Katalog Produk

Kategori ini wajib memiliki data berikut. Isi tabel di bawah bersama pelanggan sebelum publikasi.

| Data | Status | Lokasi | Catatan |
| --- | --- | --- | --- |
| Nama produk | **WAJIB DIGANTI** | `pages/katalog.html`, `pages/detail-produk.html` | 6 produk demo: Vas Lembah, Mangkuk Sagara, Teko Pagi, Selimut Padang, Nampan Ruas, Tas Tebing. |
| Kode/SKU | **WAJIB DIGANTI** | Sama seperti di atas | Format demo `MKLA-KR-01`. Ganti dengan format pelanggan. |
| Kategori | **WAJIB DIGANTI** | Atribut `data-category` di `pages/katalog.html` | Nilai yang dikenali filter: `keramik`, `tenun`, `kayu`, `anyaman`. Bila menambah kategori baru, tambahkan juga tombol filter di `.chip-row` dan kunci terjemahannya. |
| Harga | **WAJIB DIGANTI** | `pages/katalog.html`, `pages/detail-produk.html`, `pages/promo.html`, `index.html` | Ditulis langsung sebagai teks `Rp 720.000`. |
| Varian (warna/ukuran) | **WAJIB DIGANTI** | `pages/detail-produk.html` (`.variant`), `pages/koleksi.html` | Tombol ukuran memakai `data-label`; pastikan labelnya sesuai produk. |
| Spesifikasi | **WAJIB DIGANTI** | `pages/detail-produk.html` (tab Spesifikasi) | Kode, tinggi, diameter, berat, finishing, batch. |
| Bahan & perawatan | **WAJIB DIGANTI** | `pages/detail-produk.html` (tab Bahan & Ukuran, tab Perawatan) | Kunci `detail.material*`, `detail.care*`. |
| Stok | **WAJIB DIISI** | Teks catatan di `pages/katalog.html` (`katalog.priceNote`) | Demo menyatakan stok dikonfirmasi lewat WhatsApp. Bila ingin menampilkan stok per produk, tambahkan teks di setiap kartu. |
| Foto produk | **WAJIB DIGANTI** | `assets/images/` | Lihat bagian 3. |

**Data contoh yang harus diganti (ringkas):**

| Produk | SKU demo | Kategori | Harga demo |
| --- | --- | --- | --- |
| Vas Lembah | MKLA-KR-02 | Keramik | Rp 720.000 |
| Mangkuk Sagara | MKLA-KR-01 | Keramik | Rp 385.000 |
| Teko Pagi | MKLA-KR-03 | Keramik | Rp 890.000 |
| Selimut Padang | MKLA-TN-01 | Tenun | Rp 1.250.000 |
| Nampan Ruas | MKLA-KY-01 | Kayu | Rp 540.000 |
| Tas Tebing | MKLA-AN-01 | Anyaman | Rp 460.000 |

---

## 6. Bahasa Indonesia dan Inggris

**Mekanisme yang benar-benar dibuat:**

1. Bahasa Indonesia ditulis langsung di HTML, ditandai atribut `data-i18n="kunci"`.
2. Bahasa Inggris disimpan di `assets/js/translations.js` pada objek `window.MEREKALA_I18N.en`.
3. `assets/js/main.js` (`initLanguage()`) mengganti teks saat tombol ID/EN diklik, menyimpan pilihan di `localStorage` dengan kunci `merekala-lang`, dan memperbarui `<html lang>`, `document.title`, serta meta description.
4. Bahasa default: **Indonesia**. Untuk mengubah default, ubah `DEFAULT_LANG = "id"` menjadi `"en"` di `assets/js/main.js` baris ke-9.

**Cara mengganti teks pada kedua bahasa:**

| Langkah | File | Tindakan |
| --- | --- | --- |
| 1 | File HTML halaman terkait | Ubah teks Indonesia di dalam elemen yang punya `data-i18n="kunci"`. |
| 2 | `assets/js/translations.js` | Cari kunci yang sama, ubah teks Inggrisnya. |
| 3 | Browser | Muat ulang, uji tombol ID dan EN. |

**Kunci yang tidak boleh dihapus:** `a11y.skip`, `nav.*`, `cta.*`, `footer.*`, `ui.*`, `social.*`, `wa.*`. Menghapus kunci membuat teks Inggris kosong (sistem akan kembali ke teks Indonesia).

**Atribut terjemahan yang tersedia:** `data-i18n` (teks), `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, `data-i18n-content`.

**Hal yang perlu diperiksa:** navigasi, tombol, label formulir, pesan kesalahan formulir, ringkasan formulir, tab, akordeon, slider, footer, peta (judul iframe), dan tautan WhatsApp — semuanya harus berubah bahasa.

---

## 7. SEO on-page — setiap halaman

Setiap halaman memiliki title, meta description, canonical, Open Graph, dan Twitter Card sendiri.
Nilai domain `https://merekala.example.com` adalah **placeholder** dan wajib diganti dengan domain final.

| Halaman | File | Fokus kata kunci wajar |
| --- | --- | --- |
| Beranda | `index.html` | katalog kriya rumah, keramik Yogyakarta |
| Tentang | `pages/tentang.html` | cerita brand kriya, proses produksi keramik |
| Kategori | `pages/kategori.html` | kategori produk keramik, tenun, kayu, anyaman |
| Katalog | `pages/katalog.html` | katalog produk kriya, harga mangkuk keramik |
| Detail Produk | `pages/detail-produk.html` | vas keramik oxblood, spesifikasi vas stoneware |
| Koleksi | `pages/koleksi.html` | koleksi kriya, varian warna dan ukuran |
| Unggulan | `pages/unggulan.html` | produk unggulan kriya, rekomendasi hadiah |
| Promo | `pages/promo.html` | paket hadiah kriya, promo katalog produk |
| Panduan | `pages/panduan-pemesanan.html` | cara pesan kriya, pemesanan via WhatsApp |
| Pengiriman | `pages/pengiriman-retur.html` | ongkir keramik, retur produk kriya |

**Catatan:** halaman ini **tidak** memakai hreflang ID/EN karena kedua bahasa memakai URL yang sama (terjemahan di sisi klien). Jangan menambahkan `hreflang` ke URL yang sama.

---

## 7A. Potongan kode SEO aktual dan versi penggantinya

Format setiap item: nama bagian, file, penanda Ctrl+F, kode saat ini, kode pengganti, aturan, dan cara memeriksa.
Semua kode di bawah disalin dari file final di folder ini.

### 7A.1 `index.html` (Beranda)

**A. Title tag** — File: `index.html` · Cari: `meta.home.title`

KODE SAAT INI:
```html
<title data-i18n="meta.home.title">Merekala — Kriya Rumah Buatan Tangan dari Yogyakarta</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.home.title">GANTI_NAMA_BRAND — GANTI_PENAWARAN_UTAMA_DI_KOTA</title>
```
Yang diganti: teks di antara tag. Pertahankan `data-i18n` dan kunci yang sama, lalu ubah juga kunci `meta.home.title` di `translations.js`.
Pemeriksaan: tab browser menampilkan judul baru; panjang judul ideal 50–60 karakter.

**B. Meta description** — Cari: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Katalog kriya rumah Merekala: keramik putaran tangan, tenun pewarna alami, dan kayu olahan dari Yogyakarta. Lihat koleksi, bahan, dan cara memesan." data-i18n-content="meta.home.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_150_SAMPAI_160_KARAKTER" data-i18n-content="meta.home.desc">
```
Yang diganti: hanya nilai `content` (Indonesia) dan kunci `meta.home.desc` di kamus (Inggris).
Pemeriksaan: buka View Source, cari `name="description"`, pastikan hanya ada satu dan sesuai isi Beranda.

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
Yang diganti: hanya URL. Harus mengarah ke halaman itu sendiri (Beranda = root domain).
Pemeriksaan: buka halaman dari domain final, lihat source, canonical harus sama persis dengan URL di address bar.

**D. Open Graph & Twitter Card** — Cari: `og:title`

KODE SAAT INI:
```html
<meta property="og:title" content="Merekala — Kriya Rumah Buatan Tangan dari Yogyakarta" data-i18n-content="og.home.title">
<meta property="og:description" content="Keramik, tenun, dan kayu yang dikerjakan tangan dalam batch kecil di Yogyakarta." data-i18n-content="og.home.desc">
<meta property="og:url" content="https://merekala.example.com/">
<meta property="og:image" content="https://merekala.example.com/assets/images/hero-atelier.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_PRATINJAU_SOSIAL" data-i18n-content="og.home.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_SOSIAL" data-i18n-content="og.home.desc">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-atelier.png">
```
Yang diganti: nilai `content`. Gambar OG harus dapat diakses publik tanpa login, idealnya 1200×630 px (foto saat ini 16:9).
Pemeriksaan: tempel URL halaman di pembuat pratinjau Open Graph; pastikan judul, deskripsi, dan gambar muncul.

**E. Heading utama (H1)** — Cari: `home.title1`

KODE SAAT INI:
```html
<h1 class="hero__title" data-reveal style="--d:80ms"><span data-i18n="home.title1">Karya yang tumbuh dari</span> <em data-i18n="home.title2">tanah, serat, dan waktu.</em></h1>
```
KODE PENGGANTI:
```html
<h1 class="hero__title" data-reveal style="--d:80ms"><span data-i18n="home.title1">GANTI_BARIS_PERTAMA_JUDUL_UTAMA</span> <em data-i18n="home.title2">GANTI_BARIS_KEDUA_JUDUL_UTAMA</em></h1>
```
Yang diganti: teks di dalam kedua `<span>`/`<em>`. Hanya boleh ada **satu** H1 per halaman; jangan mengubah tag menjadi H2 atau menambah H1 baru.
Pemeriksaan: struktur heading menampilkan satu H1 dan beberapa H2 (kategori, produk, keunggulan, testimoni).

---

### 7A.2 `pages/tentang.html` (Tentang)

**A. Title tag** — Cari: `meta.about.title`

KODE SAAT INI:
```html
<title data-i18n="meta.about.title">Tentang Merekala — Cerita, Nilai, dan Proses Kriya</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.about.title">Tentang GANTI_NAMA_BRAND — Cerita dan Proses Produksi</title>
```

**B. Meta description** — Cari: `meta.about.desc`

KODE SAAT INI:
```html
<meta name="description" content="Cerita Merekala sejak 2019: cara kami memilih bahan, mengerjakan kriya dalam batch kecil, dan menjaga kualitas setiap produk sebelum masuk katalog." data-i18n-content="meta.about.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_HALAMAN_TENTANG_YANG_SPESIFIK" data-i18n-content="meta.about.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/tentang.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```

**D. Open Graph** — Cari: `og.about.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Merekala — Cerita, Nilai, dan Proses Kriya" data-i18n-content="og.about.title">
<meta property="og:description" content="Enam perajin, satu ruang kerja di Prawirotaman, dan komitmen pada batch kecil." data-i18n-content="og.about.desc">
<meta property="og:url" content="https://merekala.example.com/pages/tentang.html">
<meta property="og:image" content="https://merekala.example.com/assets/images/tentang-perajin.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_PRATINJAU_TENTANG" data-i18n-content="og.about.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_TENTANG" data-i18n-content="og.about.desc">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/tentang-perajin.png">
```

**E. Heading utama (H1)** — Cari: `about.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="about.title">Dimulai dari satu roda putar di Prawirotaman.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="about.title">GANTI_JUDUL_UTAMA_HALAMAN_TENTANG</h1>
```
Pemeriksaan: satu H1; H2 dipakai untuk "Nilai Kami", "Empat tahap, tanpa jalur pintas", dan "Angka yang kami pegang".

---

### 7A.3 `pages/kategori.html` (Kategori Produk)

**A. Title tag** — Cari: `meta.cat.title`

KODE SAAT INI:
```html
<title data-i18n="meta.cat.title">Kategori Produk Merekala — Keramik, Tenun, Kayu, Anyaman</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.cat.title">Kategori Produk GANTI_NAMA_BRAND — GANTI_DAFTAR_KATEGORI</title>
```

**B. Meta description** — Cari: `meta.cat.desc`

KODE SAAT INI:
```html
<meta name="description" content="Empat kategori produk Merekala: keramik stoneware, tenun pewarna alami, kayu jati, dan anyaman rotan. Lihat bahan, proses, dan cara perawatannya." data-i18n-content="meta.cat.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_KATEGORI_SESUAI_PRODUK_ASLI" data-i18n-content="meta.cat.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/kategori.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori.html">
```

**D. Open Graph** — Cari: `og.cat.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Kategori Produk Merekala" data-i18n-content="og.cat.title">
<meta property="og:description" content="Keramik, tenun, kayu, dan anyaman dengan bahan yang dilacak asalnya." data-i18n-content="og.cat.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/kategori-keramik.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Kategori Produk GANTI_NAMA_BRAND" data-i18n-content="og.cat.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_KATEGORI" data-i18n-content="og.cat.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kategori-keramik.png">
```

**E. Heading utama (H1)** — Cari: `cat.hero.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="cat.hero.title">Keramik, tenun, kayu, dan anyaman.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="cat.hero.title">GANTI_JUDUL_UTAMA_KATEGORI</h1>
```
Pemeriksaan: setiap kategori memakai H2 (bukan H1) pada blok `#keramik`, `#tenun`, `#kayu`, `#anyaman`.

---

### 7A.4 `pages/katalog.html` (Katalog Produk)

**A. Title tag** — Cari: `meta.katalog.title`

KODE SAAT INI:
```html
<title data-i18n="meta.katalog.title">Katalog Produk Merekala — Keramik, Tenun, Kayu, Anyaman</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.katalog.title">Katalog Produk GANTI_NAMA_BRAND — GANTI_JUMLAH_PRODUK Pilihan</title>
```

**B. Meta description** — Cari: `meta.katalog.desc`

KODE SAAT INI:
```html
<meta name="description" content="Katalog lengkap produk Merekala: enam produk pilihan dengan foto, harga, kode produk, dan filter kategori keramik, tenun, kayu, serta anyaman." data-i18n-content="meta.katalog.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_KATALOG_TERMASUK_JUMLAH_PRODUK_DAN_KATEGORI" data-i18n-content="meta.katalog.desc">
```
Yang diganti: sebutkan jumlah produk yang benar. Bila jumlah produk berubah, ubah juga teks `<span data-total>6</span>` pada `.catalog-count`.

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/katalog.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
```

**D. Open Graph** — Cari: `og.katalog.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Katalog Produk Merekala" data-i18n-content="og.katalog.title">
<meta property="og:description" content="Enam produk pilihan dengan filter kategori dan galeri foto." data-i18n-content="og.katalog.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/produk-vas.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Katalog Produk GANTI_NAMA_BRAND" data-i18n-content="og.katalog.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_KATALOG" data-i18n-content="og.katalog.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/produk-vas.png">
```

**E. Heading utama (H1)** — Cari: `katalog.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="katalog.title">Enam produk, satu batch terbatas.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="katalog.title">GANTI_JUDUL_UTAMA_KATALOG</h1>
```
Pemeriksaan: H1 hanya satu; setiap kartu produk memakai H2 (`.product-card__title`), bukan H1.

**F. Structured data ItemList** — Cari: `ItemList`

KODE SAAT INI:
```html
"@type": "ItemList",
    "name": "Katalog Produk Merekala",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Vas Lembah", "url": "https://merekala.example.com/pages/detail-produk.html" },
```
KODE PENGGANTI:
```html
"@type": "ItemList",
    "name": "Katalog Produk GANTI_NAMA_BRAND",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "GANTI_NAMA_PRODUK_1", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html" },
```
Yang diganti: nama produk, urutan `position`, dan domain pada setiap item. Jumlah item harus sama dengan jumlah kartu produk di halaman.
Pemeriksaan: uji blok JSON-LD di validator schema.org (Rich Results Test).

---

### 7A.5 `pages/detail-produk.html` (Detail Produk)

**A. Title tag** — Cari: `meta.detail.title`

KODE SAAT INI:
```html
<title data-i18n="meta.detail.title">Vas Lembah MKLA-KR-02 — Detail Produk Merekala</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.detail.title">GANTI_NAMA_PRODUK GANTI_SKU — Detail Produk GANTI_NAMA_BRAND</title>
```

**B. Meta description** — Cari: `meta.detail.desc`

KODE SAAT INI:
```html
<meta name="description" content="Detail produk Vas Lembah dari Merekala: vas stoneware 38 cm dengan glasir oxblood, spesifikasi lengkap, pilihan ukuran, bahan, dan cara perawatan." data-i18n-content="meta.detail.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_PRODUK_TERMASUK_BAHAN_UKURAN_DAN_KEGUNAAN" data-i18n-content="meta.detail.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/detail-produk.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html">
```
Catatan: website ini hanya memiliki **satu** halaman detail produk. Bila pelanggan ingin detail untuk setiap produk, setiap produk harus punya file HTML sendiri (di luar batas 10 halaman paket).

**D. Open Graph** — Cari: `og.detail.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Vas Lembah MKLA-KR-02 — Detail Produk Merekala" data-i18n-content="og.detail.title">
<meta property="og:description" content="Vas stoneware 38 cm dengan glasir oxblood bertingkat dan garis emas tipis." data-i18n-content="og.detail.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/produk-vas.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_NAMA_PRODUK GANTI_SKU — GANTI_NAMA_BRAND" data-i18n-content="og.detail.title">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_PRODUK" data-i18n-content="og.detail.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_FILE_FOTO.png">
```

**E. Heading utama (H1)** — Cari: `prod.vas.name`

KODE SAAT INI:
```html
<h1 class="h2" data-i18n="prod.vas.name">Vas Lembah</h1>
```
KODE PENGGANTI:
```html
<h1 class="h2" data-i18n="prod.vas.name">GANTI_NAMA_PRODUK</h1>
```
Pemeriksaan: satu H1 berisi nama produk; nama yang sama juga dipakai di kartu katalog dan judul.

**F. Structured data Product** — Cari: `"@type": "Product"`

KODE SAAT INI:
```html
"@type": "Product",
    "name": "Vas Lembah",
    "sku": "MKLA-KR-02",
    "category": "Keramik",
    "brand": { "@type": "Brand", "name": "Merekala" },
    "material": "Stoneware",
    "description": "Vas stoneware 38 cm dengan glasir oxblood bertingkat dan garis emas tipis.",
    "image": "https://merekala.example.com/assets/images/produk-vas.png"
```
KODE PENGGANTI:
```html
"@type": "Product",
    "name": "GANTI_NAMA_PRODUK",
    "sku": "GANTI_SKU",
    "category": "GANTI_KATEGORI",
    "brand": { "@type": "Brand", "name": "GANTI_NAMA_BRAND" },
    "material": "GANTI_BAHAN",
    "description": "GANTI_DESKRIPSI_PRODUK",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_FILE_FOTO.png"
```
Yang **tidak boleh** ditambahkan tanpa data nyata: `aggregateRating`, `review`, `offers` dengan harga/stok palsu. Schema ini sengaja tidak memuat harga dan rating.
Pemeriksaan: Rich Results Test → tipe Product terbaca tanpa error kritis.

---

### 7A.6 `pages/koleksi.html` (Koleksi & Varian)

**A. Title tag** — Cari: `meta.koleksi.title`

KODE SAAT INI:
```html
<title data-i18n="meta.koleksi.title">Koleksi &amp; Varian Merekala — Tanah, Serat, Rimba</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.koleksi.title">Koleksi &amp; Varian GANTI_NAMA_BRAND — GANTI_NAMA_KOLEKSI</title>
```

**B. Meta description** — Cari: `meta.koleksi.desc`

KODE SAAT INI:
```html
<meta name="description" content="Tiga koleksi Merekala: Tanah, Serat, dan Rimba. Lihat pilihan warna, ukuran, model, serta paket produk pada setiap koleksi." data-i18n-content="meta.koleksi.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_KOLEKSI_TERMASUK_NAMA_DAN_VARIAN" data-i18n-content="meta.koleksi.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/koleksi.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi.html">
```

**D. Open Graph** — Cari: `og.koleksi.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Koleksi &amp; Varian Merekala" data-i18n-content="og.koleksi.title">
<meta property="og:description" content="Tiga koleksi dengan pilihan warna, ukuran, dan paket produk." data-i18n-content="og.koleksi.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/produk-selimut.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Koleksi &amp; Varian GANTI_NAMA_BRAND" data-i18n-content="og.koleksi.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_KOLEKSI" data-i18n-content="og.koleksi.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/produk-selimut.png">
```

**E. Heading utama (H1)** — Cari: `koleksi.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="koleksi.title">Tiga koleksi dari bahan yang berbeda.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="koleksi.title">GANTI_JUDUL_UTAMA_KOLEKSI</h1>
```
Pemeriksaan: nama setiap koleksi memakai H2 di dalam panel tab, bukan H1.

---

### 7A.7 `pages/unggulan.html` (Produk Unggulan)

**A. Title tag** — Cari: `meta.unggulan.title`

KODE SAAT INI:
```html
<title data-i18n="meta.unggulan.title">Produk Unggulan Merekala — Pilihan Prioritas Batch Ini</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.unggulan.title">Produk Unggulan GANTI_NAMA_BRAND — GANTI_TAHUN_ATAU_BATCH</title>
```

**B. Meta description** — Cari: `meta.unggulan.desc`

KODE SAAT INI:
```html
<meta name="description" content="Tiga produk unggulan Merekala pada batch berjalan: Vas Lembah, Selimut Padang, dan Nampan Ruas. Lihat alasan pemilihan, keunggulan, dan rekomendasi pakainya." data-i18n-content="meta.unggulan.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_PRODUK_UNGGULAN_BESERTA_NAMA_PRODUK_ASLI" data-i18n-content="meta.unggulan.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/unggulan.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/unggulan.html">
```

**D. Open Graph** — Cari: `og.unggulan.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Produk Unggulan Merekala" data-i18n-content="og.unggulan.title">
<meta property="og:description" content="Tiga produk prioritas dengan alasan pemilihan dan rekomendasi pakai." data-i18n-content="og.unggulan.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/produk-vas.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Produk Unggulan GANTI_NAMA_BRAND" data-i18n-content="og.unggulan.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PRODUK_UNGGULAN" data-i18n-content="og.unggulan.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_FILE_FOTO.png">
```

**E. Heading utama (H1)** — Cari: `unggulan.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="unggulan.title">Tiga produk yang kami pilih lebih dulu.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="unggulan.title">GANTI_JUDUL_UTAMA_PRODUK_UNGGULAN</h1>
```

---

### 7A.8 `pages/promo.html` (Promo & Penawaran)

**A. Title tag** — Cari: `meta.promo.title`

KODE SAAT INI:
```html
<title data-i18n="meta.promo.title">Promo &amp; Penawaran Merekala — Paket Hadiah dan Meja Makan</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.promo.title">Promo &amp; Penawaran GANTI_NAMA_BRAND — GANTI_NAMA_PAKET</title>
```

**B. Meta description** — Cari: `meta.promo.desc`

KODE SAAT INI:
```html
<meta name="description" content="Promo Merekala: paket hadiah, paket meja makan, dan paket korporat dengan kode MEREKALA10. Lihat isi paket, syarat, periode, dan informasi stok." data-i18n-content="meta.promo.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_PROMO_TERMASUK_KODE_DAN_PERIODE_ASLI" data-i18n-content="meta.promo.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/promo.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html">
```

**D. Open Graph** — Cari: `og.promo.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Promo &amp; Penawaran Merekala" data-i18n-content="og.promo.title">
<meta property="og:description" content="Paket hadiah, paket meja makan, dan paket korporat dengan kode MEREKALA10." data-i18n-content="og.promo.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/produk-tas.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Promo &amp; Penawaran GANTI_NAMA_BRAND" data-i18n-content="og.promo.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PROMO" data-i18n-content="og.promo.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/produk-tas.png">
```

**E. Heading utama (H1)** — Cari: `promo.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="promo.title">Tiga paket, satu kode.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="promo.title">GANTI_JUDUL_UTAMA_PROMO</h1>
```
**F. Kode promo** — Cari: `MEREKALA10`

KODE SAAT INI:
```html
<span class="promo-code">MEREKALA10</span>
```
KODE PENGGANTI:
```html
<span class="promo-code">GANTI_KODE_PROMO</span>
```
Yang diganti: kode pada band promo **dan** kode yang disebut di pesan WhatsApp (`wa.promoS`, `wa.promoM`, `wa.promoL` di `translations.js`).
Pemeriksaan: kode baru muncul di halaman dan pada pesan WhatsApp yang terbuka.

---

### 7A.9 `pages/panduan-pemesanan.html` (Panduan Pemesanan)

**A. Title tag** — Cari: `meta.guide.title`

KODE SAAT INI:
```html
<title data-i18n="meta.guide.title">Panduan Pemesanan Merekala — Cara Memilih, Bertanya, dan Memesan</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.guide.title">Panduan Pemesanan GANTI_NAMA_BRAND — Cara Memilih dan Memesan</title>
```

**B. Meta description** — Cari: `meta.guide.desc`

KODE SAAT INI:
```html
<meta name="description" content="Panduan pemesanan Merekala: cara memilih produk, bertanya stok, memesan lewat WhatsApp, konfirmasi pembayaran, formulir pertanyaan, dan lokasi atelier." data-i18n-content="meta.guide.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_PANDUAN_SESUAI_METODE_PEMESANAN_ASLI" data-i18n-content="meta.guide.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/panduan-pemesanan.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html">
```

**D. Open Graph** — Cari: `og.guide.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Panduan Pemesanan Merekala" data-i18n-content="og.guide.title">
<meta property="og:description" content="Empat langkah memesan kriya Merekala, dari memilih sampai konfirmasi." data-i18n-content="og.guide.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/proses-tangan.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Panduan Pemesanan GANTI_NAMA_BRAND" data-i18n-content="og.guide.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PANDUAN" data-i18n-content="og.guide.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/proses-tangan.png">
```

**E. Heading utama (H1)** — Cari: `guide.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="guide.title">Empat langkah, tanpa akun dan tanpa keranjang.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="guide.title">GANTI_JUDUL_UTAMA_PANDUAN</h1>
```
**F. Structured data FAQPage** — Cari: `"@type": "FAQPage"`

KODE SAAT INI:
```html
"@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Bagaimana cara memesan produk Merekala?",
        "acceptedAnswer": { "@type": "Answer", "text": "Pilih produk di katalog, lalu hubungi WhatsApp kami dengan kode produk. Kami konfirmasi stok dan total pembayaran sebelum pengiriman." }
      },
```
KODE PENGGANTI:
```html
"@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "GANTI_PERTANYAAN_PERTAMA_SAMA_DENGAN_ACCORDION",
        "acceptedAnswer": { "@type": "Answer", "text": "GANTI_JAWABAN_PERTAMA_SAMA_DENGAN_ACCORDION" }
      },
```
Yang diganti: teks pertanyaan/jawaban harus **identik** dengan isi akordeon di halaman yang sama (kunci `faq.1.q`, `faq.1.a`, dan seterusnya). Jumlah pertanyaan di schema harus sama dengan jumlah `<details class="acc-item">`.
Pemeriksaan: Rich Results Test → tipe FAQ tampil tanpa error; bandingkan teksnya dengan akordeon di halaman.

---

### 7A.10 `pages/pengiriman-retur.html` (Pengiriman & Retur)

**A. Title tag** — Cari: `meta.shipping.title`

KODE SAAT INI:
```html
<title data-i18n="meta.shipping.title">Pengiriman &amp; Pengembalian Merekala — Area, Estimasi, dan Retur</title>
```
KODE PENGGANTI:
```html
<title data-i18n="meta.shipping.title">Pengiriman &amp; Pengembalian GANTI_NAMA_BRAND — Area dan Ketentuan</title>
```

**B. Meta description** — Cari: `meta.shipping.desc`

KODE SAAT INI:
```html
<meta name="description" content="Informasi pengiriman Merekala: area kirim, estimasi waktu, ongkir contoh, cara pengemasan keramik, serta ketentuan retur dan klaim kerusakan." data-i18n-content="meta.shipping.desc">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DESKRIPSI_PENGIRIMAN_SESUAI_KETENTUAN_ASLI" data-i18n-content="meta.shipping.desc">
```

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://merekala.example.com/pages/pengiriman-retur.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-retur.html">
```

**D. Open Graph** — Cari: `og.shipping.title`

KODE SAAT INI:
```html
<meta property="og:title" content="Pengiriman &amp; Pengembalian Merekala" data-i18n-content="og.shipping.title">
<meta property="og:description" content="Area kirim, estimasi, ongkir contoh, dan ketentuan retur." data-i18n-content="og.shipping.desc">
<meta property="og:image" content="https://merekala.example.com/assets/images/interior-ruang.png">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="Pengiriman &amp; Pengembalian GANTI_NAMA_BRAND" data-i18n-content="og.shipping.title">
<meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PENGIRIMAN" data-i18n-content="og.shipping.desc">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-ruang.png">
```

**E. Heading utama (H1)** — Cari: `shipping.title`

KODE SAAT INI:
```html
<h1 class="page-hero__title mt-1" data-i18n="shipping.title">Dikemas untuk sampai utuh.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-hero__title mt-1" data-i18n="shipping.title">GANTI_JUDUL_UTAMA_PENGIRIMAN</h1>
```
**F. Tabel ongkir** — Cari: `shipping.row1.val`

KODE SAAT INI:
```html
<span class="spec-val" data-i18n="shipping.row1.val">1–2 hari kerja · mulai Rp 15.000 · bisa ambil di atelier</span>
```
KODE PENGGANTI:
```html
<span class="spec-val" data-i18n="shipping.row1.val">GANTI_ESTIMASI_HARI · GANTI_BIAYA · GANTI_CATATAN</span>
```
Yang diganti: estimasi, biaya, dan catatan pada setiap baris (`shipping.row1` sampai `shipping.row6`). Jangan mengubah `data-i18n` karena kunci itulah yang menghubungkan versi Inggris.
Pemeriksaan: tabel menampilkan angka baru di mode ID dan EN.

---

### 7A.11 Favicon, breadcrumb, dan tautan internal (berlaku semua halaman)

**A. Favicon** — Cari: `rel="icon"`

KODE SAAT INI (di `index.html`):
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
KODE SAAT INI (di 9 file `pages/`):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI: tidak perlu diubah bila file tetap bernama `favicon.svg`. Bila memakai PNG, ganti menjadi:
```html
<link rel="icon" type="image/png" href="../assets/images/favicon.png">
```
Pemeriksaan: tab browser menampilkan ikon; tidak ada 404 untuk `favicon.svg` di Console.

**B. Breadcrumb** — Cari: `class="breadcrumb"`

KODE SAAT INI (contoh `pages/katalog.html`):
```html
<a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="katalog.html" data-i18n="nav.catalog">Katalog</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.detail">Detail Produk</span>
```
KODE PENGGANTI: sesuaikan nama halaman bila nama file berubah. Pertahankan `aria-current="page"` pada halaman aktif dan `aria-label="Breadcrumb"` pada `<nav>`.
Pemeriksaan: klik setiap tautan breadcrumb; harus membuka halaman yang benar.

**C. Tautan internal di footer** — Cari: `footer__links`

KODE SAAT INI (contoh `index.html`):
```html
<a class="footer__link" href="pages/detail-produk.html" data-i18n="nav.detail">Detail Produk</a>
```
KODE PENGGANTI: bila nama file berubah, ganti `href` di **10 file**. Di folder `pages/`, path tidak memakai `pages/` (contoh: `href="detail-produk.html"`).
Pemeriksaan: Ctrl+Klik setiap tautan footer; tidak boleh ada 404.

---

## 8. Technical SEO dan search engine

| Item | Status | Lokasi | Tindakan |
| --- | --- | --- | --- |
| `sitemap.xml` | **SUDAH DIKONFIGURASI (domain placeholder)** | `sitemap.xml` | Ganti 10 URL `https://merekala.example.com/...` dengan domain final. Perbarui `<lastmod>` setiap kali konten berubah. |
| `robots.txt` | **SUDAH DIKONFIGURASI** | `robots.txt` | Pastikan tetap `Allow: /`. Jangan menambahkan `Disallow: /` pada website produksi. |
| Canonical | **SUDAH DIKONFIGURASI (placeholder)** | `<head>` 10 halaman | Ganti domain seperti pada 7A. |
| Trailing slash & duplikasi URL | **SUDAH DIKONFIGURASI** | Semua tautan internal | Tautan internal memakai path file langsung (`.html`) tanpa trailing slash; jaga konsistensi ini. |
| HTTPS | **BUTUH PIHAK KETIGA** | Hosting | Aktifkan SSL dan redirect HTTP → HTTPS di hosting. |
| Halaman 404 | **TIDAK DIGUNAKAN** | — | Tidak ada `404.html`. Bila hosting mendukung, buat `404.html` di root dengan header dan footer yang sama. |
| Structured data | **SUDAH DIKONFIGURASI** | `index.html` (Organization), `pages/katalog.html` (ItemList), `pages/detail-produk.html` (Product), `pages/panduan-pemesanan.html` (FAQPage) | Sesuaikan nilai dengan data asli; jangan menambah rating/review palsu. Uji di validator schema.org. |
| Search Console | **BELUM TERHUBUNG** | — | Verifikasi domain, kirim `sitemap.xml`, pantau Coverage & Enhancements. Tidak ada klaim sudah terhubung. |
| Google Business Profile | **OPSIONAL** | — | Hanya bila pelanggan punya profil bisnis; perbarui alamat dan tautan situs di sana. |
| Batasan website statis | **CATATAN** | — | Tidak ada server-side redirect, tidak ada URL dinamis, dan tidak ada halaman per produk otomatis. |

---

## 9. Analytics dan tracking

| Item | Status | Keterangan |
| --- | --- | --- |
| Google Analytics 4 | **TIDAK DIGUNAKAN** | Tidak ada ID pengukuran. Bila dipasang, tambahkan snippet di `<head>` 10 file dengan ID asli `G-XXXXXXXXXX`, lalu uji di DebugView. |
| Google Tag Manager | **TIDAK DIGUNAKAN** | — |
| Meta Pixel | **TIDAK DIGUNAKAN** | — |
| Cookie pelacak | **TIDAK ADA** | Satu-satunya penyimpanan browser adalah `localStorage` untuk bahasa (`merekala-lang`), bukan pelacakan. |
| Persetujuan cookie | **BELUM DIPERLUKAN** | Wajib ditambahkan bila pelacak pihak ketiga dipasang. |
| Pengujian event | **BELUM ADA** | Tidak ada event kustom yang dikirim. |

---

## 10. Fitur, formulir, dan integrasi

| Fitur | Lokasi | Status | Cara menguji |
| --- | --- | --- | --- |
| Menu desktop | `<nav class="nav">` semua halaman | Berfungsi | Klik 9 menu, pastikan halaman benar dan penanda aktif sesuai. |
| Menu mobile | `.mobile-nav` + `.nav-toggle` | Berfungsi | Kecilkan layar < 1080 px, klik hamburger, pilih menu, pastikan menu tertutup. |
| Tombol bahasa | `.lang-switch` | Berfungsi | Klik EN lalu ID pada 2 halaman berbeda; pilihan harus tetap. |
| Filter katalog | `.chip-row` + `data-catalog` | Berfungsi | Klik "Tenun"; hanya produk tenun tampil dan jumlah berubah. Uji juga `katalog.html?kategori=kayu`. |
| Lightbox galeri | `#lightbox` di katalog | Berfungsi | Klik foto; panah kiri/kanan dan Esc. |
| Tab koleksi | `[data-tabs]` di `koleksi.html` | Berfungsi | Klik tiga tab; panel berganti. |
| Tab detail produk | `[data-tabs]` di `detail-produk.html` | Berfungsi | Klik Spesifikasi/Bahan/Perawatan. |
| Pemilih ukuran | `[data-variants]` | Berfungsi | Klik 28 cm; label "Ukuran terpilih" berubah. |
| Slider testimoni | `[data-slider]` di Beranda | Berfungsi | Klik panah dan titik. |
| Akordeon FAQ | `<details class="acc-item">` | Berfungsi | Buka/tutup setiap pertanyaan. |
| Formulir pertanyaan | `[data-demo-form]` | **Frontend saja — BELUM AKTIF mengirim** | Kosongkan nama → pesan kesalahan; isi lengkap → ringkasan muncul. Tidak ada data terkirim. |
| Tombol WhatsApp | `.fab-wa`, `.btn` WA | Berfungsi dengan nomor demo | Klik di ponsel; WhatsApp terbuka dengan pesan awal. |
| Peta Google Maps | `iframe` di halaman Panduan | Berfungsi dengan alamat demo | Peta memuat; klik "Buka di Google Maps" membuka tab baru. |
| Kembali ke atas | `.to-top` | Berfungsi | Gulir > 600 px, tombol muncul, klik → naik ke atas. |
| Booking / reservasi | — | **TIDAK DIGUNAKAN** | Di luar cakupan paket. |
| Payment gateway | — | **TIDAK DIGUNAKAN** | Di luar cakupan paket. |
| Login / akun pengguna | — | **TIDAK DIGUNAKAN** | Di luar cakupan paket. |
| Database / CMS | — | **TIDAK DIGUNAKAN** | Di luar cakupan paket. |

---

## 11. Keamanan, privasi, dan legal

| Item | Status | Catatan |
| --- | --- | --- |
| HTTPS/SSL | **BUTUH PIHAK KETIGA** | Aktifkan di hosting; tanpa SSL, `wa.me` dan peta tetap berjalan tetapi kepercayaan pengunjung turun. |
| Validasi input formulir | **SUDAH DIKONFIGURASI (sisi klien)** | Validasi klien bukan pengganti validasi server. Bila formulir diaktifkan, validasi juga di sisi layanan. |
| Perlindungan spam | **BELUM ADA** | Tambahkan captcha/honeypot bila formulir diaktifkan. |
| Penyimpanan data pengunjung | **TIDAK ADA** | Tidak ada data formulir yang disimpan. |
| Kebijakan Privasi | **BELUM ADA** | Belum ada halaman kebijakan; perlu dibuat bila formulir atau analytics diaktifkan. |
| Syarat & Ketentuan | **BELUM ADA** | Ketentuan retur/promo ditulis sebagai bagian halaman, bukan halaman legal terpisah. |
| Kredensial/API key | **TIDAK ADA** | Tidak ada kunci rahasia di file publik. Jangan menambahkan kunci apa pun di HTML/JS. |
| Script pihak ketiga | **Google Fonts + Google Maps embed** | Keduanya dimuat dari domain Google. Catat ini pada kebijakan privasi bila diwajibkan. |

---

## 12. Performa dan aksesibilitas

| Item | Status | Catatan |
| --- | --- | --- |
| Ukuran gambar | **SUDAH DIKONFIGURASI** | 14 foto PNG, total ± 2 MB, sisi terpanjang 1280 px. Kompres lagi bila mengganti foto. |
| Format WebP | **TIDAK DIGUNAKAN** | Foto memakai PNG agar kompatibel di semua hosting tanpa proses konversi. Untuk WebP: konversi `assets/images/*.png` dengan alat seperti Squoosh, simpan sebagai `.webp`, lalu ganti ekstensi path di HTML (Ctrl+F `.png`). |
| Lazy loading | **SUDAH DIKONFIGURASI** | Foto di bawah lipatan memakai `loading="lazy"`. Foto hero tidak. |
| Dimensi gambar | **SUDAH DIKONFIGURASI** | Semua `<img>` punya `width` dan `height` untuk mencegah layout shift. |
| CSS & JS | **SUDAH DIKONFIGURASI** | Satu file CSS (± 40 KB) dan dua file JS (± 22 KB), tanpa library. Belum diminifikasi. |
| Font | **EKSTERNAL** | Tiga keluarga font dari Google Fonts. Bila ingin lebih cepat, gunakan `font-display: swap` (sudah dipakai Google) atau self-host. |
| Kontras warna | **SUDAH DIKONFIGURASI** | Teks utama `#241c17` di atas `#f3eadb`. Teks kecil pada area gelap memakai parchment transparan. |
| Label formulir | **SUDAH DIKONFIGURASI** | Setiap input punya `<label for="...">`. |
| Focus state | **SUDAH DIKONFIGURASI** | `:focus-visible` dengan outline emas 2 px. |
| Navigasi keyboard | **SUDAH DIKONFIGURASI** | Tab, akordeon, slider, dan lightbox bisa diakses keyboard; Esc menutup menu/lightbox. |
| Reduced motion | **SUDAH DIKONFIGURASI** | Animasi dimatikan pada `prefers-reduced-motion: reduce`. |
| Alt text | **SUDAH DIKONFIGURASI** | Semua foto punya alt deskriptif (ID & EN). |

---

## 13. Domain, hosting, dan publikasi

| Item | Status | Tindakan |
| --- | --- | --- |
| Domain `.com` | **BUTUH PIHAK KETIGA** | Belum termasuk paket. Beli domain, arahkan DNS ke hosting. |
| Subdomain gratis | **OPSIONAL** | Tersedia bila penyedia hosting mendukung. |
| Hosting | **BUTUH PIHAK KETIGA** | Unggah seluruh isi folder ke hosting statis. Tidak ada proses build. |
| Root directory | **WAJIB DIPERIKSA** | `index.html` harus berada di root direktori publik, bukan di dalam subfolder tambahan. |
| HTTPS | **WAJIB** | Aktifkan SSL dan redirect HTTP → HTTPS. |
| Setelah domain berubah | **WAJIB DIGANTI** | Canonical (10 halaman), `og:url` (10 halaman), `og:image` (10 halaman), `sitemap.xml` (10 URL), `robots.txt` (1 URL), JSON-LD `url`/`image` (4 halaman). |
| Redirect 301 dari domain lama | **TIDAK DIGUNAKAN** | Tidak ada domain lama. Bila ada, atur di hosting. |
| Fitur di luar paket | **CATATAN** | Domain `.com`, CMS, login, payment gateway, dan sistem booking tidak termasuk. |

---

## 14. Pemeriksaan dan serah terima

1. Buka 10 halaman pada desktop (1440 px), tablet (768 px), dan ponsel (390 px).
2. Klik seluruh menu, breadcrumb, tombol CTA, tautan footer, dan tombol WhatsApp.
3. Uji filter katalog, lightbox, tab, slider, akordeon, pemilih ukuran, dan formulir.
4. Periksa Console browser pada setiap halaman: tidak boleh ada error JavaScript atau 404 aset.
5. Uji mode EN di setiap halaman; pastikan tidak ada teks Indonesia tertinggal dan layout tetap rapi.
6. Periksa metadata, canonical, OG, JSON-LD, sitemap, dan robots.
7. Cari dan hapus sisa data demo: `example.com`, `merekala.example`, `merekala.studio`, `MKR-112`, `MKLA-`, `6281234567890`.
8. Pastikan tidak ada kunci rahasia di file publik.
9. Gunakan `CHECKLIST_SEBELUM_PUBLIKASI.md` sebagai daftar centang final.
10. Serahkan folder + ZIP final, akses hosting, dan catatan data yang masih menunggu pelanggan.

---

## Lampiran — Data yang masih menunggu pelanggan

| No | Data | Dipakai di | Status |
| --- | --- | --- | --- |
| 1 | Nama brand final & tagline | Semua halaman | Menunggu |
| 2 | Logo (SVG) & favicon asli | Header, `favicon.svg` | Menunggu |
| 3 | Nomor WhatsApp aktif | Semua tombol WA | Menunggu |
| 4 | Email & alamat lengkap | Footer, halaman Panduan | Menunggu |
| 5 | Koordinat / tautan Google Maps | Halaman Panduan | Menunggu |
| 6 | Akun Instagram & TikTok | Footer | Menunggu |
| 7 | Daftar produk asli (nama, SKU, kategori, harga, varian, stok) | Katalog, Detail, Koleksi, Promo | Menunggu |
| 8 | Spesifikasi & perawatan setiap produk | Detail Produk | Menunggu |
| 9 | 14 foto asli (atau jumlah sesuai paket) | Seluruh halaman | Menunggu |
| 10 | Testimoni asli yang disetujui pelanggan | Beranda | Menunggu |
| 11 | Kebijakan retur & ongkir asli | Pengiriman & Retur | Menunggu |
| 12 | Ketentuan promo & periode | Promo | Menunggu |
| 13 | Domain final | Canonical, OG, sitemap, robots | Menunggu |
| 14 | Kebijakan privasi (bila formulir/analytics diaktifkan) | Halaman legal baru | Menunggu |
| 15 | ID Google Analytics (opsional) | `<head>` 10 halaman | Belum diperlukan |

