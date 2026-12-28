# Panduan Penggantian Website — Bara & Biji (D038)

Panduan ini disusun khusus berdasarkan **file aktual** di dalam folder `BARA_DAN_BIJI_WEBSITE/` agar pemilik website atau tim VEBBEWEB dapat mengganti data demo menjadi data pelanggan sebenarnya tanpa menebak lokasi file.

---

## Ringkasan Status Penggantian Utama

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand, tagline & monogram SVG `B&B` | WAJIB DIGANTI | Nama brand resmi, tagline ID/EN, logo SVG/PNG | Header/footer 6 file HTML (`index.html`, `pages/*.html`) & `favicon.svg` | Cari `Bara &amp; Biji` dan `B&amp;B` dengan Ctrl+F lalu ganti | Cek header, tab browser, dan footer semua 6 halaman |
| Nomor WhatsApp, telepon, email, alamat, jam buka & media sosial | WAJIB DIGANTI | Kontak aktif format `628...`, alamat lengkap, jam buka, akun IG/FB/TikTok | `assets/js/translations.js` (`BARA_BIJI_CONFIG` & `BARA_BIJI_I18N`), footer 6 HTML, `index.html` (`#lokasi`) | Ganti seluruh nomor `6281234567890`, `(021) 555-0148`, `halo@baradanbiji.id`, dan `@baradanbiji.demo` | Klik tombol WhatsApp, email, peta & sosial media |
| Seluruh konten bisnis, menu, harga, alergen, promo & testimoni | WAJIB DIGANTI | Daftar menu asli, deskripsi ID/EN, harga final, alergen, paket & periode promo | `assets/js/translations.js` (`BARA_BIJI_DISHES`, `BARA_BIJI_ADDONS`, `BARA_BIJI_DRINKS`, `BARA_BIJI_I18N`) & teks awal di 6 HTML | Perbarui pasangan nilai `id` dan `en` secara serempak | Buka semua halaman, uji tombol **ID** dan **EN** |
| 8 aset foto lokal | WAJIB DIGANTI | Tepat 8 foto asli/berlisensi komersial (tidak lebih dari 8 foto) | `assets/images/01-...` s.d. `08-...` | Timpa file dengan nama & rasio serupa agar path tetap aman | Cek 8 foto di galeri `index.html` dan halaman inner |
| Peta Google Maps | WAJIB DIGANTI | URL embed Google Maps resmi lokasi pelanggan | `index.html` (`<iframe class="map-iframe">`) & `assets/js/translations.js` (`mapsUrl`) | Ganti atribut `src` iframe dan tautan `Buka di Google Maps` | Periksa pin peta & klik tautan di `#lokasi` |
| Domain final pada SEO (`canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`) | WAJIB DIGANTI | Domain HTTPS final pelanggan | 6 file HTML, `sitemap.xml`, `robots.txt` | Ganti seluruh `GANTI_DENGAN_DOMAIN_FINAL.com` | Cek View Source tiap halaman & buka `/sitemap.xml` |
| Warna & tipografi | OPSIONAL | Palet warna & nama font pelanggan | `assets/css/style.css` (`:root` dan `@import`) | Ubah variabel `--forest`, `--limestone`, `--copper` | Cek kontras teks & keterbacaan di desktop/HP |
| Google Search Console | BUTUH PIHAK KETIGA | Akun Google pemilik domain | Tidak ada script terpasang | Verifikasi domain di Search Console & kirim `sitemap.xml` | Cek status indexing setelah publikasi |
| Google Analytics / GTM / Meta Pixel | TIDAK DIGUNAKAN | Tidak ada | Tidak ada script tracking | Tambahkan hanya bila diminta pemilik | — |
| Database reservasi, Payment Gateway, CMS | TIDAK DIGUNAKAN | Di luar paket Business Web Basic | Formulir memakai `<form data-demo-form>` (frontend-only) | Ringkasan diteruskan ke WhatsApp | Isi form & klik tombol WhatsApp |

---

## Daftar 8 Foto Aktual (`assets/images/`)

> **Penting:** Pertahankan jumlah total **maksimal 8 foto**. Jangan menambahkan foto ke-9 tanpa penyesuaian paket. Semua foto demo saat ini adalah aset visual demonstrasi — ganti dengan foto milik pelanggan atau aset stok berlisensi komersial yang sudah diverifikasi sebelum publikasi.

| No | Nama File Aktual | Dimensi | Fungsi & Halaman Pemakaian |
|---|---|---|---|
| 01 | `assets/images/01-ruang-utama-bara-biji.jpg` | 1376×768 (16:9) | Hero & galeri `index.html`, pengalaman ruang `pages/tentang.html`, OG Image `index.html` |
| 02 | `assets/images/02-iga-bakar-bara-kopi.jpg` | 1200×896 (4:3) | Kartu menu unggulan & galeri `index.html`, header `pages/menu-makanan.html`, `pages/detail-menu.html`, `pages/paket-promo.html` |
| 03 | `assets/images/03-seduh-manual-tembaga.jpg` | 896×1200 (3:4) | Galeri `index.html`, prinsip kopi `pages/tentang.html`, paket kafe `pages/paket-promo.html`, OG Image `pages/menu-minuman.html` |
| 04 | `assets/images/04-dapur-perapian-terbuka.jpg` | 1200×896 (4:3) | Konsep & galeri `index.html`, filosofi `pages/tentang.html`, detail menu sate |
| 05 | `assets/images/05-udang-galah-panggang.jpg` | 1200×896 (4:3) | Kartu unggulan & galeri `index.html`, `pages/menu-makanan.html`, detail menu udang |
| 06 | `assets/images/06-meja-hidangan-bersama.jpg` | 1376×768 (16:9) | Promo & galeri `index.html`, paket utama `pages/paket-promo.html` |
| 07 | `assets/images/07-tonik-espresso-dingin.jpg` | 482×538 | Galeri `index.html`, sorotan bar `pages/menu-minuman.html` |
| 08 | `assets/images/08-detail-kopi-biji-pilihan.jpg` | 824×540 | Galeri `index.html`, catatan seduh `pages/menu-minuman.html`, tiramisu detail menu |

---

## Panduan Bahasa Indonesia & Inggris (`assets/js/translations.js`)

Website menggunakan bahasa default **Bahasa Indonesia (`id`)** yang disimpan di `localStorage` dengan kunci `bara_biji_lang`. Saat pengunjung menekan **ID** atau **EN**, fungsi `applyTranslations()` di `assets/js/main.js` otomatis memperbarui seluruh elemen ber-atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `<title>`, serta `<meta name="description">`.

- **Penting:** Untuk mengubah judul & deskripsi halaman secara konsisten saat pengguna berganti bahasa, ubah **baik** tag HTML asli (di bawah) **maupun** objek `meta` di `assets/js/translations.js`.
- Untuk mengubah bahasa default menjadi Inggris, ubah baris `return saved === 'en' ? 'en' : 'id';` pada `getStoredLang()` di `assets/js/main.js`.

---

## 7A. Panduan Penggantian SEO dengan Potongan Kode Aktual

Semua kode **KODE SAAT INI** disalin persis dari file HTML/XML final di paket ini.

### A. Halaman 01 — `index.html`

#### 1) Title Tag & Meta Description (`index.html`)
Cari dengan Ctrl+F: `<title>Bara &amp; Biji`

KODE SAAT INI:
```html
  <title>Bara &amp; Biji — Restoran Dapur Bara &amp; Kafe Seduh Manual</title>
  <meta name="description" content="Website demo resmi Bara &amp; Biji: restoran dapur bara kayu kopi dan kafe seduh manual dengan ruang lengkung batu kapur dan hidangan Nusantara kontemporer.">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_KATA_KUNCI_UTAMA_HALAMAN_BERANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_ANDA_120_SD_160_KARAKTER">
```
Yang diubah: isi `<title>` dan nilai `content` pada `meta description`. Jangan menghapus tag `<meta>` lain.  
Pemeriksaan: buka `index.html`, tekan Ctrl+U (View Source), pastikan `<title>` dan deskripsi baru muncul satu kali dan tidak terpotong.

#### 2) Meta Robots, Canonical & Favicon (`index.html`)
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL.com` dengan domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Ganti isi `favicon.svg` bila pelanggan punya ikon sendiri.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan HTTPS dan tidak mengarah ke domain demo.

#### 3) Open Graph & Twitter/X Card (`index.html`)
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
  <meta property="og:type" content="website">
  <meta property="og:title" content="Bara &amp; Biji — Restoran Dapur Bara &amp; Kafe Seduh Manual">
  <meta property="og:description" content="Restoran dapur bara kayu kopi dan kafe seduh manual dengan ruang lengkung batu kapur dan hidangan Nusantara kontemporer.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-ruang-utama-bara-biji.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Bara &amp; Biji — Restoran Dapur Bara &amp; Kafe Seduh Manual">
  <meta name="twitter:description" content="Restoran dapur bara kayu kopi dan kafe seduh manual dengan ruang lengkung batu kapur.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-ruang-utama-bara-biji.jpg">
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_BERANDA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_UNTUK_SHARE_SOSMED">
  <meta property="og:url" content="https://DOMAIN_FINAL_PELANGGAN.com/index.html">
  <meta property="og:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/01-ruang-utama-bara-biji.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_BERANDA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_UNTUK_SHARE_SOSMED">
  <meta name="twitter:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/01-ruang-utama-bara-biji.jpg">
```
Yang diubah: nilai `content` judul, deskripsi, URL halaman, dan URL gambar preview (`og:image` / `twitter:image` wajib URL publik lengkap `https://...`).  
Pemeriksaan: uji URL final setelah online menggunakan *Meta Sharing Debugger* atau kirim tautan di WhatsApp untuk melihat kartu pratinjau.

#### 4) Structured Data JSON-LD (`index.html`)
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Bara & Biji",
    "description": "Restoran dapur bara kayu kopi dan kafe seduh manual (data contoh demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-ruang-utama-bara-biji.jpg",
    "telephone": "+62-812-3456-7890",
    "servesCuisine": ["Indonesian", "Wood-Fire Grill", "Specialty Coffee"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan Raya No. 48",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12560",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "22:00"
      }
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
    "name": "GANTI_DENGAN_NAMA_RESTORAN",
    "description": "GANTI_DENGAN_DESKRIPSI_ASLI_RESTORAN",
    "url": "https://DOMAIN_FINAL_PELANGGAN.com/index.html",
    "image": "https://DOMAIN_FINAL_PELANGGAN.com/assets/images/01-ruang-utama-bara-biji.jpg",
    "telephone": "GANTI_DENGAN_TELEPON_AKTIF",
    "servesCuisine": ["GANTI_DENGAN_JENIS_MASAKAN"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_JALAN_DAN_NOMOR",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "postalCode": "GANTI_DENGAN_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "22:00"
      }
    ]
  }
  </script>
```
Yang diubah: seluruh nilai teks sesuai fakta bisnis (jangan memasukkan rating/ulasan palsu).  
Pemeriksaan: uji di *Google Rich Results Test* setelah website online dan pastikan tidak ada error sintaks JSON.

#### 5) Heading Utama H1 & Alt Gambar Hero (`index.html`)
Cari dengan Ctrl+F: `data-i18n="home.heroTitle"`

KODE SAAT INI:
```html
            <h1 class="display-xl" data-i18n="home.heroTitle">Api Kayu Kopi, Aroma Seduh Pagi.</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-xl" data-i18n="home.heroTitle">GANTI_DENGAN_HEADLINE_UTAMA_BISNIS</h1>
```
Catatan: jangan hapus atribut `data-i18n="home.heroTitle"`, dan perbarui juga nilai `home.heroTitle` di `assets/js/translations.js` (versi `id` dan `en`).

Cari dengan Ctrl+F: `01-ruang-utama-bara-biji.jpg`

KODE SAAT INI:
```html
            <img src="assets/images/01-ruang-utama-bara-biji.jpg" alt="Ruang makan utama Bara &amp; Biji dengan dinding lengkung batu kapur, kisi kayu hijau hutan, lampu tembaga, dan tungku perapian terbuka" width="1376" height="768" data-gal-alt="0">
```

KODE PENGGANTI:
```html
            <img src="assets/images/01-ruang-utama-bara-biji.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO_RUANG_UTAMA" width="1376" height="768" data-gal-alt="0">
```
Catatan: perbarui juga array `home.galCaps` di `assets/js/translations.js` karena teks alt galeri tersinkronisasi saat tombol ID/EN ditekan.

---

### B. Halaman 02 — `pages/tentang.html`
Cari dengan Ctrl+F: `<title>Tentang Restoran`

KODE SAAT INI:
```html
  <title>Tentang Restoran — Bara &amp; Biji</title>
  <meta name="description" content="Cerita brand Bara &amp; Biji, filosofi memasak dengan bara kayu kopi, pemilihan biji kopi Nusantara, serta pengalaman bersantap di bawah lengkungan batu kapur.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Restoran — Bara &amp; Biji">
  <meta property="og:description" content="Cerita brand Bara &amp; Biji, filosofi memasak dengan bara kayu kopi, dan pengalaman bersantap.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-dapur-perapian-terbuka.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Restoran — Bara &amp; Biji">
  <meta name="twitter:description" content="Filosofi memasak dengan bara kayu kopi dan seduhan single-origin Nusantara.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-dapur-perapian-terbuka.jpg">
```

KODE PENGGANTI:
```html
  <title>Tentang Kami — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_DAN_FILOSOFI_BISNIS">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_SINGKAT">
  <meta property="og:url" content="https://DOMAIN_FINAL_PELANGGAN.com/pages/tentang.html">
  <meta property="og:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/04-dapur-perapian-terbuka.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_SINGKAT">
  <meta name="twitter:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/04-dapur-perapian-terbuka.jpg">
```

Heading H1 (`pages/tentang.html`) — Cari dengan Ctrl+F: `data-i18n="about.title"`
```html
            <h1 class="display-xl" data-i18n="about.title">Cerita di Balik Bara &amp; Biji</h1>
```
Ganti teks di HTML **dan** di `assets/js/translations.js` (`meta.about`, `about.title`).

---

### C. Halaman 03 — `pages/menu-makanan.html`
Cari dengan Ctrl+F: `<title>Menu Makanan`

KODE SAAT INI:
```html
  <title>Menu Makanan — Bara &amp; Biji</title>
  <meta name="description" content="Jelajahi kategori makanan Bara &amp; Biji: hidangan panggangan bara, pembuka berbagi, pendamping nasi rempah, hingga hidangan penutup dengan harga dan info alergen.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/menu-makanan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Menu Makanan — Bara &amp; Biji">
  <meta property="og:description" content="Kategori makanan Bara &amp; Biji lengkap dengan harga, label populer, dan informasi alergen.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/menu-makanan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-iga-bakar-bara-kopi.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Makanan — Bara &amp; Biji">
  <meta name="twitter:description" content="Hidangan panggangan bara kayu kopi, pembuka berbagi, dan penutup khas.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-iga-bakar-bara-kopi.jpg">
```

KODE PENGGANTI: ganti seluruh `Bara &amp; Biji` dengan nama brand final, sesuaikan deskripsi unik halaman menu makanan, serta ganti `GANTI_DENGAN_DOMAIN_FINAL.com` dengan domain HTTPS final.  
Heading H1 (`data-i18n="food.title"`):
```html
            <h1 class="display-xl" data-i18n="food.title">Menu Makanan Bara &amp; Dapur</h1>
```

---

### D. Halaman 04 — `pages/detail-menu.html`
Cari dengan Ctrl+F: `<title>Detail Menu`

KODE SAAT INI:
```html
  <title>Detail Menu — Bara &amp; Biji</title>
  <meta name="description" content="Komposisi lengkap, porsi, tingkat kepedasan, pilihan tambahan, estimasi harga, dan rekomendasi pasangan menu dari dapur Bara &amp; Biji.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/detail-menu.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Menu — Bara &amp; Biji">
  <meta property="og:description" content="Rincian komposisi, porsi, tingkat kepedasan, tambahan, dan rekomendasi menu Bara &amp; Biji.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/detail-menu.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-iga-bakar-bara-kopi.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Menu — Bara &amp; Biji">
  <meta name="twitter:description" content="Lihat rincian hidangan, kepedasan, dan opsi tambahan.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-iga-bakar-bara-kopi.jpg">
```
Heading H1 (`data-i18n="detail.title"`):
```html
            <h1 class="display-xl" data-i18n="detail.title">Komposisi, Porsi &amp; Kustomisasi</h1>
```
Catatan: data komposisi, porsi, alergen, dan harga per hidangan dikendalikan dari `window.BARA_BIJI_DISHES` di `assets/js/translations.js`.

---

### E. Halaman 05 — `pages/menu-minuman.html`
Cari dengan Ctrl+F: `<title>Menu Minuman`

KODE SAAT INI:
```html
  <title>Menu Minuman — Bara &amp; Biji</title>
  <meta name="description" content="Pilihan kopi seduh manual, espresso klasik, tonik espresso botani, dan minuman non-kopi dalam opsi panas atau dingin lengkap dengan ukuran dan harga.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/menu-minuman.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Menu Minuman — Bara &amp; Biji">
  <meta property="og:description" content="Kopi seduh manual tembaga, tonik espresso botani, dan racikan non-kopi panas atau dingin.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/menu-minuman.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-seduh-manual-tembaga.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Minuman — Bara &amp; Biji">
  <meta name="twitter:description" content="Seduh manual single-origin, tonik espresso botani, dan teh rempah.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-seduh-manual-tembaga.jpg">
```
Heading H1 (`data-i18n="drinks.title"`):
```html
            <h1 class="display-xl" data-i18n="drinks.title">Menu Minuman Bara &amp; Biji</h1>
```

---

### F. Halaman 06 — `pages/paket-promo.html`
Cari dengan Ctrl+F: `<title>Paket &amp; Promo`

KODE SAAT INI:
```html
  <title>Paket &amp; Promo — Bara &amp; Biji</title>
  <meta name="description" content="Paket makan bersama, bundling kopi &amp; hidangan bara, promo musiman, syarat ketentuan berlaku, serta jadwal periode promo Bara &amp; Biji.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/paket-promo.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Paket &amp; Promo — Bara &amp; Biji">
  <meta property="og:description" content="Paket makan bersama, bundling kopi dan hidangan bara, serta promo musiman.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/paket-promo.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-meja-hidangan-bersama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket &amp; Promo — Bara &amp; Biji">
  <meta name="twitter:description" content="Bundling makan berdua, meja berempat, dan jeda kopi sore.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-meja-hidangan-bersama.jpg">
```
Heading H1 (`data-i18n="promo.title"`):
```html
            <h1 class="display-xl" data-i18n="promo.title">Paket Makan &amp; Promo Musiman</h1>
```

---

### G. Metadata Dinamis di `assets/js/translations.js`
Cari dengan Ctrl+F: `meta: {`  
Pastikan setiap objek `home`, `about`, `food`, `detail`, `drinks`, `promo` pada cabang `id` **dan** `en` diperbarui agar saat pengunjung berganti bahasa, `<title>` dan `<meta name="description">` ikut berubah sesuai bahasa aktif.

### H. File Teknis SEO: `sitemap.xml` & `robots.txt`
- Di **`sitemap.xml`**, ganti seluruh `https://GANTI_DENGAN_DOMAIN_FINAL.com/` dengan domain HTTPS final serta perbarui `<lastmod>`.
- Di **`robots.txt`**, ganti `Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL.com/sitemap.xml` dengan URL sitemap final.
- **Catatan Google Search Console:** File ini hanya siap pakai; verifikasi domain dan pengiriman sitemap wajib dilakukan oleh pemilik domain setelah website online.
- **Catatan Schema Halaman Inner:** JSON-LD `Restaurant` hanya dipasang di `index.html`. Halaman inner (`pages/*.html`) **TIDAK DIGUNAKAN** schema terpisah agar tidak duplikat.
