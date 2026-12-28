# README TEKNIS — Merekala Website

Dokumen ini menjelaskan struktur teknis website apa adanya (sesuai file yang benar-benar ada di folder ini).
Tidak ada proses build, tidak ada `node_modules`, dan tidak ada framework JavaScript.

---

## 1. Peta struktur folder aktual

```text
Merekala_WEBSITE/
├── index.html                       Halaman Beranda
├── pages/
│   ├── tentang.html                 Halaman Tentang
│   ├── kategori.html                Halaman Kategori Produk
│   ├── katalog.html                 Halaman Katalog Produk (filter + lightbox)
│   ├── detail-produk.html           Halaman Detail Produk (tab + varian)
│   ├── koleksi.html                 Halaman Koleksi & Varian (tab koleksi)
│   ├── unggulan.html                Halaman Produk Unggulan
│   ├── promo.html                   Halaman Promo & Penawaran
│   ├── panduan-pemesanan.html       Halaman Panduan Pemesanan (form + FAQ + peta)
│   └── pengiriman-retur.html        Halaman Pengiriman & Retur
├── assets/
│   ├── css/
│   │   └── style.css                Seluruh gaya visual (design system + komponen + responsif)
│   ├── js/
│   │   ├── main.js                  Seluruh interaksi frontend
│   │   └── translations.js          Kamus Bahasa Inggris untuk semua teks antarmuka
│   └── images/                      14 foto (PNG) — lihat daftar di README.md
├── favicon.svg                      Favicon (SVG, monogram Merekala)
├── robots.txt                       Aturan crawling + lokasi sitemap
├── sitemap.xml                      10 URL halaman
├── README.md                        Ringkasan website, halaman, fitur
├── README_PANDUAN_PENGGANTIAN.md    Panduan mengganti konten & SEO (paling lengkap)
├── README_TEKNIS.md                 Dokumen ini
├── KONFIGURASI_DAN_INTEGRASI.md     Daftar konfigurasi & integrasi eksternal
└── CHECKLIST_SEBELUM_PUBLIKASI.md   Checklist QA sebelum publikasi
```

Tidak ada folder `fonts/` dan `icons/` karena font dimuat dari Google Fonts dan semua ikon ditulis langsung sebagai SVG inline di HTML. Tidak ada file CSS/JS tambahan selain yang disebut di atas.

---

## 2. Fungsi setiap file HTML

| File | Isi teknis penting |
| --- | --- |
| `index.html` | Hero + 6 section. Memuat JSON-LD `Organization`. Gambar hero memakai `fetchpriority="high"`. |
| `pages/tentang.html` | Split layout, timeline proses (`counter` CSS), statistik. Tanpa JSON-LD. |
| `pages/kategori.html` | Empat blok kategori dengan anchor `#keramik`, `#tenun`, `#kayu`, `#anyaman`, tabel perbandingan. |
| `pages/katalog.html` | Toolbar filter (`data-filter-group`), grid (`data-catalog`), kartu (`data-category`), lightbox (`#lightbox`), JSON-LD `ItemList`. |
| `pages/detail-produk.html` | Galeri utama + 3 thumbnail (`data-detail-thumb`), pemilih varian (`data-variants`), tab (`data-tabs`), JSON-LD `Product` (tanpa harga/ulasan). |
| `pages/koleksi.html` | Tab koleksi (`data-tabs`), grid produk per koleksi, tabel varian & paket. |
| `pages/unggulan.html` | Tiga blok produk unggulan + statistik perbandingan. |
| `pages/promo.html` | Band promo, tiga kartu paket (`.price-card`), daftar syarat. |
| `pages/panduan-pemesanan.html` | Timeline, formulir (`data-demo-form`), akordeon FAQ (`<details>`), embed Google Maps, JSON-LD `FAQPage`. |
| `pages/pengiriman-retur.html` | Tabel area kirim, timeline pengemasan, dua panel klaim/retur. |

Semua halaman memuat urutan script yang sama di akhir `<body>`:

```html
<script src="../assets/js/translations.js"></script>
<script src="../assets/js/main.js"></script>
```

(`index.html` memakai path tanpa `../`.)

---

## 3. Fungsi file CSS dan JavaScript

### `assets/css/style.css`
Satu file, terbagi dalam 22 blok berurutan:

1. Tokens (`:root` variabel warna, font, jarak)
2. Reset & base
3. Tipografi
4. Layout (`.wrap`, `.stage`, `.frame`, `.contour-bg`)
5. Header
6. Menu mobile
7. Tombol
8. Hero
9. Page hero & breadcrumb
10. Kartu & grid
11. Toolbar & chip filter
12. Tab
13. Tabel spesifikasi
14. Slider
15. Akordeon
16. Kartu harga
17. Galeri & lightbox
18. Peta & formulir
19. Footer
20. Elemen mengambang (WhatsApp, back to top)
21. Animasi reveal + `prefers-reduced-motion`
22. Utilitas (timeline, info panel, layout detail, promo band, media query mobile)

Warna utama didefinisikan sekali di `:root`:

```css
--parchment: #f3eadb;
--ink: #241c17;
--oxblood: #4b1b1e;
--gold: #a8834a;
```

### `assets/js/main.js`
Modul IIFE tanpa dependensi. Fungsi yang dijalankan setelah `DOMContentLoaded`:

| Fungsi | Tugas |
| --- | --- |
| `initLanguage()` | Membaca pilihan bahasa dari `localStorage` (kunci `merekala-lang`), menerapkan terjemahan, memperbarui `<html lang>`, `document.title`, meta description, dan tautan WhatsApp. |
| `initHeader()` | Bayangan header saat scroll, buka/tutup menu mobile, kunci scroll body, tutup dengan Esc. |
| `initReveal()` | `IntersectionObserver` untuk animasi `[data-reveal]`. |
| `initCatalogFilter()` | Filter kategori, jumlah produk, empty state, dan filter awal dari `?kategori=`. |
| `initLightbox()` | Galeri foto layar penuh, panah kiri/kanan, Esc, klik latar. |
| `initTabs()` | Tab dengan dukungan panah keyboard. |
| `initSliders()` | Slider testimoni (track, titik, tombol). |
| `initDetailGallery()` | Ganti foto utama dari thumbnail. |
| `initVariants()` | Pilih ukuran produk dan perbarui label. |
| `initForm()` | Validasi formulir demo dan ringkasan hasil. |
| `initBackToTop()` | Tombol kembali ke atas muncul setelah 600 px. |
| `initYear()` | Menulis tahun berjalan pada `[data-year]`. |

### `assets/js/translations.js`
Objek global `window.MEREKALA_I18N.en` berisi ± 490 pasangan kunci–teks Inggris.
Teks Indonesia berada langsung di HTML dengan atribut `data-i18n`.

Atribut yang dikenali `main.js`:

| Atribut | Mengganti |
| --- | --- |
| `data-i18n` | Isi teks elemen |
| `data-i18n-placeholder` | Atribut `placeholder` |
| `data-i18n-aria` | Atribut `aria-label` |
| `data-i18n-alt` | Atribut `alt` gambar |
| `data-i18n-content` | Atribut `content` (meta description / OG) |
| `data-i18n-title` | Atribut `title` (tersedia, belum dipakai) |

---

## 4. Di mana konten disimpan

| Jenis konten | Lokasi |
| --- | --- |
| Teks Indonesia (semua halaman) | Langsung di dalam file HTML masing-masing |
| Teks Inggris | `assets/js/translations.js` |
| Nama & harga produk | HTML katalog + halaman detail |
| Caption & alt gambar | Atribut `alt`, `data-alt`, `data-caption` pada HTML |
| Nomor WhatsApp | Tautan `wa.me/6281234567890` + atribut `data-wa-number` |
| Alamat & email | Footer setiap halaman + halaman Panduan |
| Metadata SEO | Blok `<head>` setiap halaman |
| Peta | `<iframe>` Google Maps di `pages/panduan-pemesanan.html` |
| Warna & tipografi | `:root` pada `assets/css/style.css` |

---

## 5. Teknologi dan dependensi

- **HTML5** semantik (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`, `details`).
- **CSS3**: custom properties, grid, flexbox, `clamp()`, `aspect-ratio`, animasi, `prefers-reduced-motion`.
- **JavaScript ES5+/ES2015**: `IntersectionObserver`, `localStorage`, `URLSearchParams`, `fetch` tidak dipakai.
- **Google Fonts** (eksternal, butuh internet): Fraunces, Inter, JetBrains Mono.
- **Google Maps Embed** (iframe publik, tanpa API key).
- **Tidak ada** library JS, jQuery, Bootstrap, atau framework CSS.

Jika ingin bekerja sepenuhnya offline, unduh ketiga font ke `assets/fonts/`, tambahkan `@font-face` di `style.css`, lalu hapus tag `<link>` Google Fonts di setiap halaman.

---

## 6. Cara menjalankan secara lokal

```bash
# 1. Ekstrak folder
unzip D093_MEREKALA_WEBSITE_FINAL.zip
cd Merekala_WEBSITE

# 2. Jalankan server statis sederhana
python3 -m http.server 8000

# 3. Buka di browser
# http://localhost:8000
```

Membuka `index.html` langsung dari file manager juga berfungsi, karena semua path bersifat relatif.
Server lokal hanya disarankan agar perilaku `localStorage` dan font konsisten seperti di hosting.

---

## 7. Cara publikasi (tanpa build)

1. Unggah **seluruh isi** folder `Merekala_WEBSITE` ke direktori publik hosting.
2. Pastikan `index.html` berada di root direktori publik.
3. Aktifkan HTTPS (SSL).
4. Perbarui domain pada `canonical`, `og:url`, `og:image`, `sitemap.xml`, dan `robots.txt`.
5. Kirim `sitemap.xml` ke Google Search Console setelah domain aktif.

Tidak ada perintah `npm install`, `npm run build`, atau konfigurasi bundler.

---

## 8. Integrasi eksternal dan prasyaratnya

| Integrasi | Wajib? | Prasyarat |
| --- | --- | --- |
| Google Fonts | Tidak (ada fallback font sistem) | Koneksi internet pengunjung |
| Google Maps Embed | Tidak | Tidak ada; embed publik |
| WhatsApp (wa.me) | Tidak | Nomor WhatsApp aktif berformat internasional |
| Formulir pengiriman data | **Belum ada** | Butuh layanan pihak ketiga (Formspree, Google Forms, atau backend sendiri) |
| Analytics | **Belum ada** | Butuh akun GA4/GTM dan ID pengukuran |

---

## 9. Batasan teknis yang diketahui

- Formulir hanya memvalidasi dan menampilkan ringkasan; tidak mengirim data.
- Bahasa Inggris diterapkan di sisi klien pada URL yang sama, sehingga mesin pencari mengindeks satu URL per halaman (tidak ada URL `/en/` terpisah). Hreflang ID/EN **tidak** dipasang karena arsitekturnya tidak mendukung dua URL terpisah.
- Stok, harga, dan promo bersifat statis di HTML.
- Lightbox hanya memuat foto produk yang ditandai `data-lightbox` pada halaman katalog.
- Animasi dimatikan otomatis bila pengunjung mengaktifkan *prefers-reduced-motion*.
- Tidak ada halaman 404 kustom karena hosting statis menanganinya sendiri; dapat ditambahkan sesuai penyedia hosting.
