# README_PANDUAN_PENGGANTIAN.md

Panduan praktis mengganti isi demo **Loka Properti** (paket D055) menjadi website milik pelanggan sebenarnya.
Semua lokasi file di bawah sudah diverifikasi terhadap folder `Loka_Properti_WEBSITE` yang benar-benar dihasilkan.

**Cara membaca status:**

| Status | Arti |
| --- | --- |
| WAJIB DIGANTI | Wajib diganti sebelum publikasi |
| WAJIB DIISI | Bagian kosong yang harus diisi data pelanggan |
| OPSIONAL | Ganti bila pelanggan memilikinya |
| SUDAH DIKONFIGURASI | Sudah berfungsi, cukup diperiksa |
| BUTUH PIHAK KETIGA | Perlu akun/layanan eksternal |
| TIDAK DIGUNAKAN | Tidak ada di website ini |

**Peta halaman (8 halaman):** `index.html` (Beranda), `pages/profil-agen.html`, `pages/katalog.html`, `pages/detail-properti.html`, `pages/proyek-kawasan.html`, `pages/tipe-unit.html`, `pages/fasilitas.html`, `pages/skema-pembelian.html`.

> Catatan path: file di `pages/` memakai awalan `../` untuk aset (`../assets/...`) dan beranda (`../index.html`). Jangan menghapus awalan itu saat mengedit.

---

## 1. Identitas dan branding

| Item | Status | Data yang disiapkan | Lokasi file | Cara mengganti | Cara memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nama brand "Loka Properti" | WAJIB DIGANTI | Nama brand final | `index.html` + 7 file di `pages/` | Cari `<span class="brand__name">Loka</span>` dan `<span class="brand__sub">Properti</span>`. Ada di header, menu seluler, dan footer setiap halaman (3 tempat per halaman). | Semua header & footer menampilkan nama baru, tidak ada sisa "Loka". |
| Judul tab & nama situs | WAJIB DIGANTI | Nama brand final | `<title>` dan `<meta property="og:site_name">` di 8 file HTML + objek `LOKA_META` di `assets/js/translations.js` | Ganti teks di HTML **dan** di `LOKA_META` (lihat bagian 7). | Tab browser dan source halaman menampilkan judul baru; klik EN juga berubah. |
| Tagline / deskripsi singkat | WAJIB DIGANTI | 1–2 kalimat profil | Hero `index.html`, `.footer__brand p` di 8 file, `prof.lead` di `pages/profil-agen.html` | Ganti teks di HTML **dan** padanannya di `assets/js/translations.js`. | Teks berubah di ID maupun EN. |
| Logo monogram arch (SVG) | OPSIONAL | File logo SVG/PNG | Inline `<svg class="brand__mark">` di 8 file HTML | Ganti seluruh blok `<svg class="brand__mark">…</svg>` dengan logo pelanggan (tinggi ± 38px). Bila logo berupa gambar: `<img src="../assets/images/logo.svg" alt="Nama Brand" class="brand__mark">`. | Logo tampil di header, menu seluler, dan footer. |
| Favicon | SUDAH DIKONFIGURASI | — | `favicon.svg` (dirujuk dari `<link rel="icon">` di 8 file) | Ganti isi `favicon.svg` dengan logo pelanggan (viewBox 64×64 disarankan). | Buka tab browser: ikon tampil. |
| Warna brand | SUDAH DIKONFIGURASI | Kode hex final | `assets/css/style.css` blok 1 (`--navy`, `--pale`, `--silver`, `--accent`) | Ubah nilai hex; seluruh situs mengikuti. | Periksa hero, tombol, header, footer. |
| Tipografi | SUDAH DIKONFIGURASI | — | `<link href="https://fonts.googleapis.com/...">` di 8 file + `--font-display`/`--font-body` di `assets/css/style.css` | Ganti nama font di kedua tempat bila pelanggan punya font sendiri. | Judul memakai font baru, tidak ada teks terpotong. |
| Nama demo/fiktif lain | WAJIB DIGANTI | — | Lihat bagian 2 dan 3 | Semua harga, alamat, nomor telepon, testimoni, nama tim, dan persentase progres adalah contoh. | Cari kata `contoh` dan `demo` untuk menemukan semua penanda. |

> Jangan mengubah atribut `data-i18n` / `data-i18n-html` pada elemen. Teks Indonesia di HTML **dan** padanan Inggris di `assets/js/translations.js` harus diganti bersama; jika tidak, tombol EN akan mengembalikan teks lama.

---

## 2. Seluruh konten website

| Halaman | Bagian yang diganti | Status | Lokasi | Catatan |
| --- | --- | --- | --- | --- |
| Beranda | Eyebrow, H1, subjudul hero, 2 CTA, catatan | WAJIB DIGANTI | `index.html` bagian `<!-- HERO -->` | — |
| Beranda | 3 angka statistik (12 / 240+ / 04) | WAJIB DIGANTI | `.hero__stats` | Angka contoh; hapus bila tidak ingin diklaim. |
| Beranda | Ticker (Cluster/Apartemen/…) | WAJIB DIGANTI | `.marquee__group` | Grup kedua **sengaja tidak** ber-`data-i18n` (duplikat visual). Bila daftar kategori diganti, ubah kedua grup. |
| Beranda | 4 kartu jenis properti | WAJIB DIGANTI | `.card-grid` pertama | — |
| Beranda | 7 sel Bento Grid | WAJIB DIGANTI | `<div class="bento">` | Termasuk 3 butir daftar di sel besar. |
| Beranda | 3 listing unggulan | WAJIB DIGANTI | `.card-grid` kedua | Nama unit, lokasi, 4 spesifikasi, harga. |
| Beranda | 3 testimoni | WAJIB DIGANTI | `.quote-grid` | **Wajib** diganti dengan testimoni asli yang disetujui klien. |
| Profil Agen | Latar belakang (3 paragraf), 4 butir kredensial | WAJIB DIGANTI | `pages/profil-agen.html` `.split` pertama | — |
| Profil Agen | Visi, misi, 2 aturan | WAJIB DIGANTI | `.vm-grid` (4 kartu) | — |
| Profil Agen | Perjalanan 4 tonggak | WAJIB DIGANTI | `.timeline` | Tahun dan isi adalah contoh. |
| Profil Agen | 6 layanan | WAJIB DIGANTI | `.card-grid` | — |
| Profil Agen | 3 anggota tim + tabel kredensial | WAJIB DIGANTI | `.team-grid`, tabel `.data` | Inisial avatar (RS/NA/BP) diganti manual. |
| Katalog | 8 kartu unit | WAJIB DIGANTI | `#catalog` | Atribut `data-type` (`cluster`/`apartment`/`land`/`commercial`) dan `data-loc` (`cilandak`/`kemang`/`simatupang`) menentukan filter. |
| Detail Properti | 1 unit unggulan | WAJIB DIGANTI | seluruh `pages/detail-properti.html` | Foto, harga, status, 4 poin penting, tabel 10 baris. |
| Proyek & Kawasan | 3 proyek, konsep, tabel progres | WAJIB DIGANTI | `pages/proyek-kawasan.html` | Persentase progres wajib diperbarui atau dihapus. |
| Tipe & Denah | 3 tipe, tabel perbandingan, denah | WAJIB DIGANTI | `pages/tipe-unit.html` | Denah hanya ditandai ilustrasi bila belum ada gambar kerja. |
| Fasilitas | 6 fasilitas, tabel akses, 9 caption galeri | WAJIB DIGANTI | `pages/fasilitas.html` | Jarak wajib diukur ulang. |
| Skema Pembelian | 3 skema, tabel simulasi, tabel biaya, 6 FAQ | WAJIB DIGANTI | `pages/skema-pembelian.html` | Angka DP/tenor/biaya wajib dikonfirmasi penjual dan bank. |
| Skema Pembelian | Info kontak, formulir, peta | WAJIB DIGANTI | bagian `#kontak` | Lihat bagian 4. |
| Semua | Teks footer | WAJIB DIGANTI | `.site-footer` di 8 file | — |

**Konten contoh yang tidak boleh dianggap fakta:** seluruh harga (Rp 1,85 M / 1,2 M / 2,4 M / 980 jt / 1,65 M / 1,15 M / 2,3 M / 2,6 M), angka pengalaman, jumlah transaksi, testimoni, nama tim, sertifikat "SHM (contoh)", persentase progres, jarak akses, dan alamat kantor.

---

## 3. Foto, video, ikon, dan aset

Total **12 foto**, semuanya lokal di `assets/images/` dalam format WebP (lebar maksimal 1600 px, total ± 2 MB).

| No | Nama file | Fungsi / dipakai di | Alt text saat ini | Ukuran tampil |
| --- | --- | --- | --- | --- |
| 1 | `hero-rumah.webp` | Hero beranda, katalog, detail, galeri | "Fasad rumah tinggal modern dengan pintu melengkung saat senja" | 16:9 asli, dipotong arch |
| 2 | `ruang-tamu.webp` | Panel kecil hero, katalog, detail, galeri | "Ruang tamu dengan jendela melengkung dan tirai tipis" | 4:5 |
| 3 | `udara-kawasan.webp` | Sel bento besar, konsep kawasan, galeri | "Foto udara kawasan perumahan terencana dengan taman dan kolam" | 16:9 |
| 4 | `cluster.webp` | Listing, katalog, proyek, galeri | "Deretan rumah cluster modern dengan taman tropis" | 4:3 |
| 5 | `apartemen.webp` | Listing, katalog, proyek, galeri | "Menara apartemen modern dengan balkon kaca" | 4:3 |
| 6 | `ruko.webp` | Listing, katalog, proyek, galeri | "Fasad ruko komersial tiga lantai dengan kaca lebar" | 4:3 |
| 7 | `dapur.webp` | Katalog, detail, tipe unit, galeri | "Dapur modern dengan pulau marmer dan kabinet biru gelap" | 4:3 |
| 8 | `kantor-agen.webp` | Profil agen (cerita + CTA) | "Ruang rapat kantor agen properti dengan meja kayu dan maket rumah" | 4:5 |
| 9 | `denah.webp` | Tipe unit | "Denah bangunan dua kamar tidur di atas kertas gambar" | 16:10 |
| 10 | `kolam-clubhouse.webp` | CTA katalog, proyek, galeri | "Kolam renang clubhouse saat senja dengan kolonade melengkung" | 4:5 |
| 11 | `taman-pergola.webp` | Detail, fasilitas, galeri | "Jalur taman tropis dengan pergola melengkung" | 4:5 |
| 12 | `tanah.webp` | Katalog, galeri | "Kavling tanah kosong dengan penanda batas dan pohon dewasa" | 4:3 |

**Ketentuan penggantian**

- Nama file **harus tetap sama** (`hero-rumah.webp`, dst.) agar 8 halaman tidak perlu diubah. Bila ingin nama baru, perbarui semua `src` di 8 file HTML.
- Format: WebP, lebar 1200–1600 px untuk hero, 800 px untuk kartu, di bawah 250 KB per file.
- Pertahankan atribut `width`, `height`, `loading`, dan `fetchpriority` agar tidak terjadi layout shift. Sesuaikan `width`/`height` dengan rasio asli foto baru.
- Alt text wajib deskriptif. Untuk gambar dekoratif murni, gunakan `alt=""`.
- Lisensi: foto demo ini adalah ilustrasi hasil generasi AI dan **tidak** mewakili proyek nyata. Foto pengganti harus milik klien atau berlisensi jelas; catat sumbernya di file ini.

**Ikon dan font**

- Ikon: SVG inline (sprite `<symbol id="i-…">`) di awal `<body>` setiap file HTML. Tidak ada file ikon terpisah, jadi tidak ada folder `assets/icons/`.
- Font: Google Fonts (Archivo, Inter) dimuat lewat `<link>`. Tidak ada file font lokal, jadi tidak ada folder `assets/fonts/`.

---

## 4. Informasi bisnis dan kontak

| Item | Status | Lokasi | Cara mengganti | Pemeriksaan |
| --- | --- | --- | --- | --- |
| Nomor WhatsApp (semua tombol `wa.me`) | WAJIB DIGANTI | `assets/js/main.js`, konstanta paling atas: `var WA_NUMBER = "6281234567890";` | Ubah **satu tempat** ini saja. Format internasional tanpa `+`, tanpa spasi. | Klik tombol WhatsApp di header, hero, kartu, CTA, footer, dan tombol melayang di 8 halaman. |
| Pesan awal WhatsApp | OPSIONAL | `assets/js/translations.js`, semua kunci berawalan `wa.` | Ubah pasangan `[Indonesia, English]`. | Buka `wa.me` dan lihat teks yang sudah terisi. |
| Nomor telepon tampil & tautan `tel:` | WAJIB DIGANTI | `href="tel:+6281234567890"` dan `data-i18n="ct.phoneValue"` di 8 file + `translations.js` | Ganti keduanya agar konsisten. | Klik nomor di ponsel: aplikasi telepon terbuka. |
| Email | WAJIB DIGANTI | `href="mailto:halo@lokaproperti.id"` di footer 8 halaman dan `#kontak` | Ganti alamatnya. | Klik: klien email terbuka. |
| Alamat kantor | WAJIB DIGANTI | `#kontak` (`pages/skema-pembelian.html`), footer, menu seluler, dan kunci `ct.addressValue` di `translations.js` | Ganti di semua tempat. | Cek konsistensi di 8 halaman. |
| Jam operasional | WAJIB DIGANTI | `data-i18n="ct.hoursValue"` + kunci `ct.hoursValue` | Ganti teks ID dan EN. | Tampil benar di ID/EN. |
| Google Maps embed | WAJIB DIGANTI | `pages/skema-pembelian.html` → `.map-frame iframe src="https://www.google.com/maps?q=..."` | Ganti bagian `q=` dengan alamat/koordinat final (spasi menjadi `+`). | Peta menampilkan lokasi benar. |
| Tautan "Buka di Google Maps" | WAJIB DIGANTI | `pages/skema-pembelian.html` dan `pages/detail-properti.html` | Samakan dengan alamat embed. | Terbuka di tab baru. |
| Media sosial | WAJIB DIGANTI | Footer 8 halaman + `.social-row` di `#kontak` | Saat ini mengarah ke `https://www.instagram.com/` dan sejenisnya. Ganti dengan URL profil nyata; hapus tautan yang tidak dimiliki. | Semua tautan membuka profil benar. |
| Hapus peta/sosial yang tidak dipakai | OPSIONAL | sama | Hapus seluruh blok agar tidak ada tautan mati. | Tidak ada ikon yang mengarah ke halaman umum. |

---

## 5. Data khusus kategori properti

| Data | Status | Lokasi | Catatan |
| --- | --- | --- | --- |
| Nama unit/proyek | WAJIB DIGANTI | `index.html` listing, `pages/katalog.html` (8 kartu), `pages/detail-properti.html`, `pages/proyek-kawasan.html` | Nama unit pada kartu katalog **tidak** memakai `data-i18n` karena berupa nama diri. |
| Jenis (cluster/apartemen/tanah/komersial) | WAJIB DIGANTI | Kartu katalog: atribut `data-type` **dan** label `data-i18n="kat.t*"` | `data-type` harus sama dengan nilai `data-filter-type` pada chip. |
| Lokasi | WAJIB DIGANTI | Kartu katalog: atribut `data-loc` **dan** label `data-i18n="home.l1loc/l2loc/l3loc"` | `data-loc` harus sama dengan nilai `data-filter-loc` (`cilandak`/`kemang`/`simatupang`). |
| Harga | WAJIB DIGANTI | `.price` di setiap kartu, `pages/detail-properti.html` kotak harga & tabel, `pages/tipe-unit.html` tabel, `pages/skema-pembelian.html` tabel simulasi | Tulis lengkap dan konsisten (mis. `Rp 1.850.000.000`). |
| Luas tanah / bangunan | WAJIB DIGANTI | `.specs` dan tabel | Gunakan m² dan angka final. |
| Kamar tidur / kamar mandi / lantai | WAJIB DIGANTI | `.specs`, tabel detail, tabel perbandingan | — |
| Status ketersediaan | WAJIB DIGANTI | `.badge` pada kartu + `det.statusValue` | Saat ini "Tersedia", "Siap huni", "Terbatas". |
| Sertifikat / legalitas | WAJIB DIGANTI | `det.cert` → nilai `det.certValue`; tabel kredensial di Profil Agen | **Hanya** isi bila sudah diverifikasi. Jangan mencantumkan klaim legal yang belum diperiksa. |
| Fasilitas kawasan | WAJIB DIGANTI | `pages/fasilitas.html` (6 kartu) | Sesuaikan dengan fasilitas nyata. |
| Akses & jarak | WAJIB DIGANTI | `pages/fasilitas.html` tabel `.data` | Ukur ulang; jangan pertahankan angka demo. |
| Progres proyek | WAJIB DIGANTI | `pages/proyek-kawasan.html` tabel | Perbarui persentase atau hapus kolomnya. |
| Denah / tipe unit | WAJIB DIGANTI | `pages/tipe-unit.html` (3 kartu + tabel + denah) | Ganti dengan gambar kerja resmi bila tersedia. |
| Skema DP, tenor, bunga, biaya | WAJIB DIGANTI | `pages/skema-pembelian.html` (3 kartu + 2 tabel) | Wajib dikonfirmasi penjual dan bank. Angka demo bukan penawaran. |
| FAQ | WAJIB DIGANTI | `pages/skema-pembelian.html` (6 item) | Jawaban harus sesuai kebijakan klien. |

---

## 6. Bahasa Indonesia dan Inggris

- **Bahasa default:** Indonesia (`<html lang="id">`).
- **Tempat penyimpanan kamus:** `assets/js/translations.js`, objek `LOKA_I18N`. Format setiap baris: `"kunci": ["teks Indonesia", "teks English"],`
- **Mekanisme:** setiap elemen teks memiliki `data-i18n` (teks biasa), `data-i18n-html` (boleh berisi tag), `data-i18n-placeholder` (placeholder formulir), atau `data-i18n-aria` (aria-label). Saat bahasa diganti, `main.js` menulis ulang teksnya.
- **Penyimpanan pilihan:** `localStorage` dengan kunci `loka-lang`, sehingga pilihan terbawa antarhalaman dan setelah reload.
- **Metadata per bahasa:** objek `LOKA_META` di `assets/js/translations.js` mengubah `<title>` dan `<meta name="description">` sesuai bahasa aktif.
- **Tombol bahasa:** `.lang__btn[data-lang="id"]` dan `[data-lang="en"]` di header setiap halaman; status aktif memakai `aria-pressed`.

**Cara mengganti teks dua bahasa dengan aman**

1. Cari teks di file HTML → catat nilai `data-i18n`-nya.
2. Buka `assets/js/translations.js`, cari kunci yang sama.
3. Ganti teks Indonesia (indeks `0`) **dan** Inggris (indeks `1`).
4. Muat ulang halaman, uji tombol ID dan EN.

**Mengubah bahasa default menjadi Inggris:** di `assets/js/main.js`, pada fungsi `init()`, ubah `var saved = "id";` menjadi `var saved = "en";` dan fallback `if (stored === "en" || stored === "id")` biarkan apa adanya.

**Pemeriksaan:** tidak boleh ada teks Indonesia tersisa saat EN aktif. Item yang tetap sama di kedua bahasa hanya nama diri, harga, dan angka.

---

## 7. SEO on-page — setiap halaman

Berikut potongan kode **asli** dari file yang dihasilkan. Gunakan Ctrl+F dengan penanda yang diberikan.

### 7.1 `index.html` (Beranda)

**A. Title tag** — File: `index.html` · Cari: `<title>Loka Properti`

KODE SAAT INI:
```html
  <title>Loka Properti — Agen Properti Residensial &amp; Komersial Jakarta Selatan</title>
```
KODE PENGGANTI:
```html
  <title>GANTI_NAMA_BRAND — GANTI_LAYANAN_UTAMA di GANTI_KOTA</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (± 60 karakter, unik per halaman).
Pemeriksaan: tab browser dan `<head>` menampilkan judul baru; tidak terpotong di hasil pencarian.

**B. Meta description** — Cari: `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Loka Properti mendampingi pembelian, penjualan, dan penyewaan properti di Jakarta Selatan: cluster, apartemen, tanah, dan komersial. Konsultasi awal tanpa biaya.">
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BERANDA_120_SAMPAI_160_KARAKTER">
```
Yang diganti: hanya nilai `content`; pertahankan `name="description"`.
Pemeriksaan: deskripsi muncul satu kali, spesifik untuk beranda, tidak sama dengan halaman lain.

**C. Canonical URL** — Cari: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
KODE PENGGANTI:
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/index.html">
```
Yang diganti: nilai `href`. Setiap halaman harus menunjuk ke URL-nya sendiri.
Pemeriksaan: canonical tiap halaman berbeda dan sesuai nama file.

**D. Meta robots** — KODE SAAT INI:
```html
  <meta name="robots" content="index, follow">
```
KODE PENGGANTI (bila situs final): tetap sama. Bila masih demo dan tidak ingin diindeks:
```html
  <meta name="robots" content="noindex, nofollow">
```
Yang diganti: hanya nilai `content`, dan **hanya** bila memang ingin mengecualikan halaman.
Pemeriksaan: pastikan situs produksi **tidak** memakai `noindex`.

**E. Open Graph** — Cari: `og:title`

KODE SAAT INI:
```html
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Loka Properti">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="Loka Properti — Ruang yang tepat untuk hidup yang Anda pilih">
  <meta property="og:description" content="Agen properti residensial dan komersial di Jakarta Selatan. Kami memetakan kebutuhan Anda, menyaring unit yang sesuai, dan mendampingi hingga akta ditandatangani.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-rumah.webp">
```
KODE PENGGANTI:
```html
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_SOSIAL">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_SOSIAL">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/index.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-image.jpg">
```
Yang diganti: nilai `content`. `og:image` sebaiknya JPG/PNG 1200×630 px, dapat diakses publik tanpa login.
Pemeriksaan: tempel URL ke pratinjau Open Graph; gambar dan judul muncul.

**F. Twitter/X Card** — Cari: `twitter:card`

KODE SAAT INI:
```html
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Loka Properti — Ruang yang tepat untuk hidup yang Anda pilih">
  <meta name="twitter:description" content="Agen properti residensial dan komersial di Jakarta Selatan. Pendampingan dari pencarian sampai akta.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-rumah.webp">
```
KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_JUDUL_PRATINJAU_SOSIAL">
  <meta name="twitter:description" content="GANTI_DESKRIPSI_PRATINJAU_SOSIAL">
  <meta name="twitter:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-image.jpg">
```
Pemeriksaan: kartu pratinjau tampil benar di validator kartu X/Twitter.

**G. Heading utama** — Cari: `hero__title`

KODE SAAT INI:
```html
          <h1 class="h1 hero__title" data-i18n-html="home.title">Ruang yang tepat untuk <span class="italic-accent">hidup</span> yang Anda pilih.</h1>
```
KODE PENGGANTI:
```html
          <h1 class="h1 hero__title" data-i18n-html="home.title">GANTI_H1_UTAMA_BERANDA <span class="italic-accent">GANTI_KATA_PENEKANAN</span></h1>
```
Heading H2 terkait — Cari: `adv.title`

KODE SAAT INI:
```html
            <h2 class="h2 mt-4" data-i18n="home.advTitle">Empat hal yang membuat proses membeli tidak melelahkan.</h2>
```
KODE PENGGANTI:
```html
            <h2 class="h2 mt-4" data-i18n="home.advTitle">GANTI_H2_KEUNGGULAN_BISNIS</h2>
```
Yang diganti: teks di dalam heading. **Jangan** menghapus `class`, `data-i18n`, atau `data-i18n-html` — menghapusnya akan mematikan pengalih bahasa.
Pemeriksaan: hanya ada satu `<h1>` per halaman; urutan H1 → H2 → H3 logis; teks heading juga berubah saat EN aktif (ganti juga di `translations.js`).

**H. Gambar dan alt text** — Cari: `fetchpriority="high"`

KODE SAAT INI:
```html
            <img src="assets/images/hero-rumah.webp" alt="Fasad rumah tinggal modern dengan pintu melengkung saat senja" width="900" height="1100" fetchpriority="high">
```
KODE PENGGANTI:
```html
            <img src="assets/images/hero-rumah.webp" alt="GANTI_DESKRIPSI_FOTO_HERO" width="900" height="1100" fetchpriority="high">
```
Yang diganti: `alt` (dan `src` hanya bila nama file berubah). Pertahankan `width`, `height`, `loading`, `fetchpriority`.
Pemeriksaan: gambar tampil, teks alt terbaca di alat aksesibilitas, tidak ada ikon gambar rusak.

**I. Structured data / JSON-LD** — Cari: `application/ld+json` (hanya ada di `index.html`)

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Loka Properti",
    "description": "Agen properti residensial dan komersial di Jakarta Selatan (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "telephone": "+6281234567890",
    "email": "halo@lokaproperti.id",
    "areaServed": "Jakarta Selatan, Indonesia",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Cendana Raya No. 88, Cilandak Barat",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12430",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Sa 09:00-18:00"
  }
  </script>
```
KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "GANTI_NAMA_BRAND",
    "description": "GANTI_DESKRIPSI_SINGKAT_BISNIS",
    "url": "https://DOMAIN-FINAL-ANDA.com/",
    "telephone": "GANTI_NOMOR_TELEPON",
    "email": "GANTI_EMAIL",
    "areaServed": "GANTI_AREA_LAYANAN",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Sa 09:00-18:00"
  }
  </script>
```
Yang diganti: semua nilai string. Tipe `RealEstateAgent` **sudah sesuai** kategori; jangan diganti. Jangan menambahkan `aggregateRating`/`review` tanpa data ulasan nyata.
Pemeriksaan: uji di Rich Results Test; tidak boleh ada galat.

**J. Favicon** — Cari: `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```
KODE PENGGANTI (bila memakai PNG/ICO tambahan):
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/images/favicon-32.png">
```
Pemeriksaan: ikon tampil di tab browser dan hasil pencarian.

### 7.2 `pages/profil-agen.html` (Profil Agen)

**A. Title** — Cari: `<title>Profil Agen`
```html
  <title>Profil Agen — Loka Properti Jakarta Selatan</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_PROFIL</title>
```

**B. Meta description** — Cari: `Profil Loka Properti: cara kerja tim`
```html
  <meta name="description" content="Profil Loka Properti: cara kerja tim, visi dan misi, perjalanan sejak 2013, layanan, serta kredensial yang dapat diperiksa di Jakarta Selatan.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PROFIL">
```

**C. Canonical** — Cari: `profil-agen.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-agen.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/profil-agen.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Profil Agen — Loka Properti Jakarta Selatan">
  <meta property="og:description" content="Cara kerja, visi, misi, dan perjalanan Loka Properti sebagai agen properti di Jakarta Selatan.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-agen.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kantor-agen.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_PROFIL">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PROFIL">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/profil-agen.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-profil.jpg">
```

**G. H1** — Cari: `prof.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="prof.title">Agen yang tumbuh bersama kawasan, bukan bersama iklan.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="prof.title">GANTI_H1_HALAMAN_PROFIL</h1>
```

**H. Alt text** — Cari: `kantor-agen.webp`
```html
            <img src="../assets/images/kantor-agen.webp" alt="Ruang rapat kantor agen properti dengan meja kayu dan maket rumah" width="800" height="1000" loading="lazy">
```
```html
            <img src="../assets/images/kantor-agen.webp" alt="GANTI_DESKRIPSI_FOTO_KANTOR" width="800" height="1000" loading="lazy">
```

**I. Structured data** — TIDAK DIGUNAKAN di halaman ini (schema organisasi cukup di beranda agar tidak duplikat).

### 7.3 `pages/katalog.html` (Katalog)

**A. Title** — Cari: `<title>Katalog Properti`
```html
  <title>Katalog Properti — Cluster, Apartemen, Tanah, Komersial | Loka Properti</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_KATALOG</title>
```

**B. Meta description** — Cari: `Katalog unit Loka Properti`
```html
  <meta name="description" content="Katalog unit Loka Properti di Cilandak, Kemang, dan TB Simatupang. Saring berdasarkan jenis properti dan lokasi, lengkap dengan harga dan status.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_KATALOG">
```

**C. Canonical** — Cari: `katalog.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/katalog.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Katalog Properti — Loka Properti Jakarta Selatan">
  <meta property="og:description" content="Delapan unit di Cilandak, Kemang, dan TB Simatupang. Saring berdasarkan jenis dan lokasi.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/cluster.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_KATALOG">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_KATALOG">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/katalog.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-katalog.jpg">
```

**G. H1** — Cari: `kat.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="kat.title">Delapan unit yang bisa Anda periksa sekarang.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="kat.title">GANTI_H1_HALAMAN_KATALOG</h1>
```
Bila jumlah unit berubah, sesuaikan angka "Delapan/Delapan" pada H1 (ID) dan "Eight" (EN) di `translations.js`.

**H. Alt text kartu** — Cari: `cluster.webp` (kartu pertama)
```html
              <img src="../assets/images/cluster.webp" alt="Deretan rumah cluster modern dengan taman tropis" width="800" height="600" loading="lazy">
```
```html
              <img src="../assets/images/cluster.webp" alt="GANTI_DESKRIPSI_FOTO_UNIT" width="800" height="600" loading="lazy">
```

**I. Structured data** — TIDAK DIGUNAKAN. Halaman ini berisi katalog contoh; memasang schema `Product`/`Offer` dengan harga demo akan menampilkan data yang salah di hasil pencarian. Tambahkan hanya setelah harga final terverifikasi.

### 7.4 `pages/detail-properti.html` (Detail Properti)

**A. Title** — Cari: `<title>Detail Properti`
```html
  <title>Detail Properti — Loka Cendana Residence Tipe 96 | Loka Properti</title>
```
```html
  <title>Detail Properti — GANTI_NAMA_UNIT | GANTI_NAMA_BRAND</title>
```

**B. Meta description** — Cari: `Spesifikasi lengkap Loka Cendana`
```html
  <meta name="description" content="Spesifikasi lengkap Loka Cendana Residence tipe 96 di Cilandak: luas tanah dan bangunan, kamar, sertifikat, status, dan harga penawaran.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DETAIL">
```

**C. Canonical** — Cari: `detail-properti.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/detail-properti.html">
```

**E. Open Graph** — Cari: `og:type" content="article"`
```html
  <meta property="og:type" content="article">
  <meta property="og:title" content="Detail Properti — Loka Cendana Residence Tipe 96">
  <meta property="og:description" content="Luas tanah 120 m², luas bangunan 96 m², tiga kamar tidur, dua kamar mandi. Status dan harga adalah contoh demo.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-rumah.webp">
```
```html
  <meta property="og:type" content="article">
  <meta property="og:title" content="Detail Properti — GANTI_NAMA_UNIT">
  <meta property="og:description" content="GANTI_RINGKASAN_SPESIFIKASI_UNIT">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/detail-properti.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-detail.jpg">
```

**G. H1** — Cari: `det.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="det.title">Loka Cendana Residence, tipe 96.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="det.title">GANTI_NAMA_UNIT, TIPE_XX.</h1>
```
Ganti juga nilai kunci `det.title` di `translations.js` (kedua bahasa).

**H. Alt text foto utama** — Cari: `det-media`
```html
              <img src="../assets/images/hero-rumah.webp" alt="Fasad rumah tinggal modern dengan pintu melengkung saat senja" width="900" height="675" fetchpriority="high">
```
```html
              <img src="../assets/images/hero-rumah.webp" alt="GANTI_DESKRIPSI_FOTO_UNIT_UTAMA" width="900" height="675" fetchpriority="high">
```

**I. Structured data** — TIDAK DIGUNAKAN. Harga dan status unit masih contoh; schema `Product`/`Offer` hanya boleh ditambahkan setelah data final terverifikasi.

### 7.5 `pages/proyek-kawasan.html` (Proyek & Kawasan)

**A. Title** — Cari: `<title>Proyek &amp; Kawasan`
```html
  <title>Proyek &amp; Kawasan — Cilandak, Kemang, TB Simatupang | Loka Properti</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_PROYEK</title>
```

**B. Meta description** — Cari: `Tiga proyek Loka Properti`
```html
  <meta name="description" content="Tiga proyek Loka Properti beserta konsep kawasan, fasilitas lingkungan, dan tahapan progres yang dapat dipantau calon pembeli.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PROYEK">
```

**C. Canonical** — Cari: `proyek-kawasan.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/proyek-kawasan.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Proyek &amp; Kawasan — Loka Properti">
  <meta property="og:description" content="Tiga proyek di Cilandak, Kemang, dan TB Simatupang dengan konsep kawasan dan tahapan progres.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/udara-kawasan.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_PROYEK">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_PROYEK">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/proyek-kawasan.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-proyek.jpg">
```

**G. H1** — Cari: `proj.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="proj.title">Tiga proyek, tiga karakter kawasan.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="proj.title">GANTI_H1_HALAMAN_PROYEK</h1>
```

**H. Alt text** — Cari: `udara-kawasan.webp`
```html
            <img src="../assets/images/udara-kawasan.webp" alt="Foto udara kawasan perumahan terencana dengan taman dan kolam" width="900" height="560" loading="lazy">
```
```html
            <img src="../assets/images/udara-kawasan.webp" alt="GANTI_DESKRIPSI_FOTO_UDARA_KAWASAN" width="900" height="560" loading="lazy">
```

**I. Structured data** — TIDAK DIGUNAKAN di halaman ini.

### 7.6 `pages/tipe-unit.html` (Tipe Unit & Denah)

**A. Title** — Cari: `<title>Tipe Unit &amp; Denah`
```html
  <title>Tipe Unit &amp; Denah — Tipe 60, 96, 120 | Loka Properti</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_TIPE_UNIT</title>
```

**B. Meta description** — Cari: `Perbandingan tipe unit`
```html
  <meta name="description" content="Perbandingan tipe unit Loka Cendana Residence: tipe 60, 96, dan 120 dengan luas tanah, luas bangunan, jumlah kamar, denah, dan harga contoh.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TIPE_UNIT">
```

**C. Canonical** — Cari: `tipe-unit.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/tipe-unit.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Tipe Unit &amp; Denah — Loka Properti">
  <meta property="og:description" content="Tipe 60, 96, dan 120 dengan perbandingan luas, kamar, denah, dan harga contoh.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/denah.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_TIPE_UNIT">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_TIPE_UNIT">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/tipe-unit.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-tipe.jpg">
```

**G. H1** — Cari: `tipe.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="tipe.title">Tiga tipe, satu kawasan, perbedaan yang jelas.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="tipe.title">GANTI_H1_HALAMAN_TIPE_UNIT</h1>
```

**H. Alt text denah** — Cari: `denah.webp`
```html
            <img src="../assets/images/denah.webp" alt="Denah bangunan dua kamar tidur di atas kertas gambar" width="900" height="560" loading="lazy">
```
```html
            <img src="../assets/images/denah.webp" alt="GANTI_DESKRIPSI_GAMBAR_DENAH" width="900" height="560" loading="lazy">
```

**I. Structured data** — TIDAK DIGUNAKAN di halaman ini.

### 7.7 `pages/fasilitas.html` (Fasilitas & Lingkungan)

**A. Title** — Cari: `<title>Fasilitas &amp; Lingkungan`
```html
  <title>Fasilitas &amp; Lingkungan — Loka Cendana Residence | Loka Properti</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_FASILITAS</title>
```

**B. Meta description** — Cari: `Fasilitas kawasan Loka Cendana`
```html
  <meta name="description" content="Fasilitas kawasan Loka Cendana Residence dan lingkungan sekitarnya: taman, kolam clubhouse, penjagaan 24 jam, akses tol, MRT, sekolah, dan rumah sakit.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
```

**C. Canonical** — Cari: `fasilitas.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/fasilitas.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Fasilitas &amp; Lingkungan — Loka Cendana Residence">
  <meta property="og:description" content="Fasilitas kawasan dan akses sekitar: taman, kolam clubhouse, penjagaan 24 jam, tol, MRT, sekolah, dan rumah sakit.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kolam-clubhouse.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_FASILITAS">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_FASILITAS">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/fasilitas.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-fasilitas.jpg">
```

**G. H1** — Cari: `fas.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="fas.title">Fasilitas yang ada hari ini, bukan yang direncanakan.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="fas.title">GANTI_H1_HALAMAN_FASILITAS</h1>
```

**H. Alt text galeri** — Cari: `gallery__item`
```html
            <img src="../assets/images/hero-rumah.webp" alt="Fasad rumah tinggal modern dengan pintu melengkung saat senja" width="900" height="450" loading="lazy">
```
```html
            <img src="../assets/images/hero-rumah.webp" alt="GANTI_DESKRIPSI_FOTO_GALERI" width="900" height="450" loading="lazy">
```
Caption galeri juga perlu diganti: cari `data-i18n="fas.g1"` … `fas.g9` (9 item) dan padanannya di `translations.js`.

**I. Structured data** — TIDAK DIGUNAKAN di halaman ini.

### 7.8 `pages/skema-pembelian.html` (Skema Pembelian)

**A. Title** — Cari: `<title>Skema Pembelian`
```html
  <title>Skema Pembelian — Tunai, KPR, Tunai Bertahap | Loka Properti</title>
```
```html
  <title>GANTI_JUDUL_HALAMAN_SKEMA</title>
```

**B. Meta description** — Cari: `Skema pembelian properti Loka Properti`
```html
  <meta name="description" content="Skema pembelian properti Loka Properti: tunai, KPR dengan simulasi tiga tenor, tunai bertahap, tabel perkiraan biaya tambahan, FAQ, dan kontak.">
```
```html
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_SKEMA">
```

**C. Canonical** — Cari: `skema-pembelian.html"` di baris canonical
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
```
```html
  <link rel="canonical" href="https://DOMAIN-FINAL-ANDA.com/pages/skema-pembelian.html">
```

**E. Open Graph** — Cari: `og:title`
```html
  <meta property="og:title" content="Skema Pembelian — Loka Properti">
  <meta property="og:description" content="Tunai, KPR dengan simulasi tiga tenor, tunai bertahap, tabel perkiraan biaya, FAQ, dan kontak.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kolam-clubhouse.webp">
```
```html
  <meta property="og:title" content="GANTI_JUDUL_PRATINJAU_SKEMA">
  <meta property="og:description" content="GANTI_DESKRIPSI_PRATINJAU_SKEMA">
  <meta property="og:url" content="https://DOMAIN-FINAL-ANDA.com/pages/skema-pembelian.html">
  <meta property="og:image" content="https://DOMAIN-FINAL-ANDA.com/assets/images/og-skema.jpg">
```

**G. H1** — Cari: `skema.title`
```html
          <h1 class="h1 page-hero__title" data-i18n="skema.title">Tiga cara membayar, dengan konsekuensi yang berbeda.</h1>
```
```html
          <h1 class="h1 page-hero__title" data-i18n="skema.title">GANTI_H1_HALAMAN_SKEMA</h1>
```

**H. Judul peta (iframe title)** — Cari: `title="Peta lokasi kantor`
```html
              <iframe title="Peta lokasi kantor Loka Properti (data demo)" src="https://www.google.com/maps?q=Jl.+Cendana+Raya+No.+88+Cilandak+Barat+Jakarta+Selatan&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```
```html
              <iframe title="Peta lokasi kantor GANTI_NAMA_BRAND" src="https://www.google.com/maps?q=GANTI_ALAMAT_FINAL&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```

**I. Structured data** — TIDAK DIGUNAKAN di halaman ini.

### 7.9 Metadata bahasa Inggris (dikendalikan JavaScript)

Judul dan deskripsi bahasa Inggris **tidak** berada di HTML, melainkan di `assets/js/translations.js`. Cari: `window.LOKA_META = {`

KODE SAAT INI (kutipan):
```javascript
  "katalog.html": {
    id: { title: "Katalog Properti — Cluster, Apartemen, Tanah, Komersial | Loka Properti", desc: "Katalog unit Loka Properti di Cilandak, Kemang, dan TB Simatupang. Saring berdasarkan jenis properti dan lokasi, lengkap dengan harga dan status." },
    en: { title: "Property Catalog — Clusters, Apartments, Land, Commercial | Loka Properti", desc: "The Loka Properti catalog in Cilandak, Kemang and TB Simatupang. Filter by property type and area, with prices and status for each unit." }
  },
```
KODE PENGGANTI:
```javascript
  "katalog.html": {
    id: { title: "GANTI_JUDUL_KATALOG_ID", desc: "GANTI_DESKRIPSI_KATALOG_ID" },
    en: { title: "GANTI_JUDUL_KATALOG_EN", desc: "GANTI_DESKRIPSI_KATALOG_EN" }
  },
```
Yang diganti: nilai `title` dan `desc` untuk **kedelapan** kunci halaman (`index.html`, `profil-agen.html`, `katalog.html`, `detail-properti.html`, `proyek-kawasan.html`, `tipe-unit.html`, `fasilitas.html`, `skema-pembelian.html`).
Pemeriksaan: klik EN → judul tab dan meta description berubah; klik ID → kembali.
Catatan: karena bahasa hanya diganti di sisi klien pada URL yang sama, **jangan** menambahkan `hreflang` dan jangan mengklaim dua versi bahasa terindeks terpisah.

### 7.10 URL internal, breadcrumb, dan tautan
- Nama file sudah deskriptif dan huruf kecil: `index.html`, `pages/profil-agen.html`, `pages/katalog.html`, `pages/detail-properti.html`, `pages/proyek-kawasan.html`, `pages/tipe-unit.html`, `pages/fasilitas.html`, `pages/skema-pembelian.html`.
- Breadcrumb ada di setiap halaman dalam (`.crumb`), contoh kode saat ini:
```html
          <nav class="crumb" aria-label="Breadcrumb" data-i18n-aria="ui.breadcrumb">
            <a href="../index.html" data-i18n="crumb.home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" data-i18n="nav.katalog">Katalog</span>
          </nav>
```
- Bila nama file diubah, perbarui **semua** `href` di 8 halaman, footer, menu seluler, `sitemap.xml`, `robots.txt`, nilai `canonical`, serta kunci `LOKA_META`.

---

## 8. Technical SEO dan mesin pencari

| Item | Status | Lokasi | Tindakan |
| --- | --- | --- | --- |
| `sitemap.xml` | WAJIB DIGANTI | `sitemap.xml` | Ganti `https://GANTI_DENGAN_DOMAIN_FINAL` pada kedelapan `<loc>`. Perbarui bila nama file berubah. |
| `robots.txt` | WAJIB DIGANTI | `robots.txt` | Ganti baris `Sitemap:` dengan URL final. Jangan menambahkan `Disallow: /` pada situs produksi. |
| HTTPS & redirect | BUTUH PIHAK KETIGA | Pengaturan hosting | Aktifkan SSL dan redirect HTTP → HTTPS. |
| Halaman 404 | OPSIONAL | Hosting | Buat `404.html` di root hosting dan arahkan ke sana. |
| Trailing slash & duplikat URL | OPSIONAL | Hosting | Pilih satu format konsisten (mis. `pages/katalog.html`, bukan `/pages/katalog/`). |
| Structured data | SUDAH DIKONFIGURASI | `index.html` JSON-LD | Validasi di Rich Results Test. |
| Search Console | BUTUH PIHAK KETIGA | — | Verifikasi domain milik klien, kirim `sitemap.xml`, pantau Coverage. **Belum terhubung** pada demo ini. |
| Google Business Profile | BUTUH PIHAK KETIGA | — | Hanya bila bisnis memenuhi syarat; samakan nama, alamat, dan telepon (NAP) dengan website. |
| Batasan statis | — | — | Website statis tidak dapat melakukan redirect server, menyajikan halaman dinamis, atau menangani formulir tanpa layanan tambahan. |

---

## 9. Analytics dan tracking

**TIDAK DIGUNAKAN.** Tidak ada Google Analytics 4, Google Tag Manager, Meta Pixel, atau alat pelacak lain di website ini, dan tidak ada ID pengukuran palsu yang dipasang.

Bila pelanggan menginginkannya: buat properti di penyedia terkait, lalu tempelkan skrip di dalam `<body>` pada kedelapan file (jangan di `<head>` agar tidak memblokir render), dan siapkan banner persetujuan cookie bila diwajibkan. Pengujian event dan verifikasi kepatuhan menjadi tanggung jawab pemilik akun.

---

## 10. Fitur, formulir, dan integrasi

| Fitur | Status | Lokasi | Cara menguji |
| --- | --- | --- | --- |
| Menu desktop 8 item + penanda aktif | SUDAH DIKONFIGURASI | `.nav` di 8 file | Buka setiap halaman, pastikan menu yang aktif bergaris bawah. |
| Menu seluler | SUDAH DIKONFIGURASI | `#burger`, `#mobileNav` | Kecilkan lebar browser ≤ 1180 px, buka/tutup menu, tekan Escape. |
| Pengalih bahasa | SUDAH DIKONFIGURASI | `.lang__btn`, `assets/js/main.js` | Klik EN di satu halaman, pindah halaman, pilihan harus tetap. |
| Galeri + lightbox | SUDAH DIKONFIGURASI | `#gallery`, `#lightbox` (`pages/fasilitas.html`) | Klik foto, gunakan panah, Escape. |
| Filter katalog (jenis + lokasi) | SUDAH DIKONFIGURASI | `[data-filter-type]`, `[data-filter-loc]`, `#catalog` | Klik tiap chip; jumlah kartu dan teks penghitung harus berubah. |
| FAQ accordion | SUDAH DIKONFIGURASI | `.faq__q` (`pages/skema-pembelian.html`) | Klik pertanyaan; hanya satu terbuka. |
| Tombol WhatsApp | SUDAH DIKONFIGURASI | Semua `[data-wa]` | Klik; WhatsApp terbuka dengan pesan terisi sesuai halaman. |
| Peta Google Maps | SUDAH DIKONFIGURASI (alamat demo) | `pages/skema-pembelian.html` `#kontak` | Ganti alamat, pastikan peta memuat. |
| Tombol kembali ke atas | SUDAH DIKONFIGURASI | `#toTop` | Gulir ke bawah, tombol muncul, klik → naik. |
| Animasi saat digulir | SUDAH DIKONFIGURASI | `[data-reveal]` | Gulir; elemen muncul halus. |
| **Formulir kontak** | **BELUM AKTIF (front-end saja)** | `#contactForm` (`pages/skema-pembelian.html`) | Isi kosong → 4 pesan galat. Isi lengkap → ringkasan muncul. **Tidak ada data yang dikirim atau disimpan.** |

**Untuk mengaktifkan pengiriman formulir** diperlukan layanan pihak ketiga (mis. Formspree, Getform, Google Apps Script) atau backend. Langkah umum ada di `KONFIGURASI_DAN_INTEGRASI.md` bagian 2. Jangan menaruh kunci rahasia apa pun di file frontend.

---

## 11. Keamanan, privasi, dan legal

- **HTTPS**: aktifkan di hosting (di luar kode).
- **Validasi input**: formulir memvalidasi di browser saja. Ini bukan pengamanan server. Bila nanti dihubungkan ke endpoint, validasi ulang di sisi server dan tambahkan perlindungan spam.
- **Data pribadi**: demo ini tidak mengumpulkan data. Bila formulir diaktifkan, tambahkan pernyataan tujuan penggunaan data dan tautan kebijakan privasi.
- **Kebijakan Privasi / Syarat & Ketentuan / Cookie Policy**: TIDAK DIGUNAKAN pada paket ini. Bila ditambahkan, buat sebagai halaman terpisah dan statusnya **draft yang wajib diperiksa pemilik bisnis** — bukan nasihat hukum.
- **Rahasia**: tidak ada kunci API, token, atau kata sandi di file mana pun. Jangan menambahkannya ke HTML/CSS/JS publik.

---

## 12. Performa dan aksesibilitas

- Gambar: sudah WebP, lebar maksimal 1600 px, atribut `width`/`height` selalu ada, `loading="lazy"` untuk gambar di bawah lipatan, `fetchpriority="high"` hanya untuk gambar hero.
- Font dimuat dari Google Fonts dengan `preconnect`. Bila ingin sepenuhnya lokal, unduh font dan ganti `<link>` menjadi `@font-face` di `assets/css/style.css`.
- Aksesibilitas: sudah ada skip link, label formulir, `aria-current`, `aria-expanded`, `aria-pressed`, `aria-label`, fokus terlihat, dan dukungan `prefers-reduced-motion`. Jangan menghapus atribut tersebut saat mengganti teks.
- Kontras: teks utama `#0A1A2A` di atas `#F5F8FA` dan teks `#DCE9F5` di atas `#0A1A2A`. Periksa ulang bila palet diubah.

---

## 13. Domain, hosting, dan publikasi

Saat domain berubah, perbarui **semua** tempat berikut:

1. `canonical` di 8 file HTML.
2. `og:url` dan `og:image` di 8 file HTML.
3. `twitter:image` di 8 file HTML.
4. `url` di JSON-LD (`index.html`).
5. `sitemap.xml` (8 baris `<loc>`).
6. `robots.txt` (baris `Sitemap:`).

Langkah publikasi umum untuk website statis:

1. Unggah seluruh isi folder `Loka_Properti_WEBSITE` ke direktori publik hosting (mis. `public_html`).
2. Pastikan `index.html` berada di root, bukan di dalam subfolder, dan folder `pages/` serta `assets/` ikut terunggah.
3. Aktifkan SSL/HTTPS dan paksa redirect dari HTTP.
4. Uji semua halaman melalui domain final.

Termasuk dalam paket: hosting gratis 3 bulan dan publikasi. Tidak termasuk: domain `.com` dan perpanjangan setelah masa layanan.

---

## 14. Pemeriksaan dan serah terima

Urutan yang disarankan:

1. Ganti identitas brand (bagian 1).
2. Ganti seluruh konten (bagian 2) beserta padanan bahasa Inggris di `translations.js`.
3. Ganti 12 foto dan alt text (bagian 3).
4. Perbarui kontak, WhatsApp, dan peta (bagian 4).
5. Lengkapi data properti (bagian 5).
6. Uji ID/EN di kedelapan halaman (bagian 6).
7. Ganti seluruh metadata SEO dan canonical (bagian 7).
8. Perbarui `sitemap.xml` dan `robots.txt` (bagian 8).
9. Jalankan `CHECKLIST_SEBELUM_PUBLIKASI.md`.
10. Cari sisa kata `Loka`, `contoh`, `demo`, `GANTI_DENGAN_DOMAIN_FINAL`, dan `GANTI_` di semua file — tidak boleh ada yang tertinggal.
