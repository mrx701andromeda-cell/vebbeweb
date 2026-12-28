# README_PANDUAN_PENGGANTIAN — Roda Kencana (D040)

Panduan praktis berbahasa Indonesia untuk mengganti data demo pada website statis **Roda Kencana** (6 halaman HTML terpisah, khusus **rental mobil**). Seluruh lokasi file dan potongan kode di bawah diverifikasi langsung dari file aktual di dalam folder `RODA_KENCANA_WEBSITE/`.

## 1. Ringkasan Status Penggantian Utama

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand, alamat, telepon, email, WhatsApp, medsos | **WAJIB DIGANTI** | Nama brand final, nomor WA (`628...`), email, alamat, URL medsos | `assets/js/translations.js` (`window.RK_CONFIG`), `index.html`, `pages/*.html` | Edit properti di `window.RK_CONFIG` serta teks statis HTML | Klik tombol WA, cek footer & `pages/syarat.html` |
| Data 6 armada mobil (nama, harga, deposit, kapasitas, fitur) | **WAJIB DIGANTI** | Spesifikasi & tarif asli (ID & EN) | `assets/js/translations.js` (`window.RK_FLEET`) | Edit tiap objek mobil tanpa menghapus properti `id`/`image` | Buka `pages/katalog.html` & `pages/detail.html` |
| Seluruh copy teks & terjemahan ID / EN | **WAJIB DIGANTI** | Narasi bisnis asli dalam Bahasa Indonesia & Inggris | `assets/js/translations.js` (`window.RK_TRANSLATIONS`) + fallback HTML | Ganti pasangan `id` dan `en` secara selaras | Ganti tombol `ID`/`EN` di setiap halaman |
| 8 aset foto lokal | **WAJIB DIGANTI** (jika memakai foto asli klien) | 8 foto mobil/interior/pengemudi berkualitas baik (JPG/WebP) | `assets/images/` | Timpa file dengan nama yang sama atau perbarui path di HTML & `translations.js` | Pastikan semua gambar tajam & tidak rusak |
| Favicon monogram RK | **OPSIONAL** | Logo/ikon SVG persegi | `favicon.svg` + inline SVG `<svg class="brand-mark">` di 6 file HTML | Ganti isi `favicon.svg` dan SVG header/footer | Cek tab browser & header di semua halaman |
| Peta Google Maps | **WAJIB DIGANTI** | Nama tempat / koordinat kantor asli | `pages/syarat.html` (tag `<iframe>` & `<a>`) | Ganti parameter `q=` pada URL Maps | Pastikan pin peta tepat di lokasi kantor |
| Domain final di SEO, Sitemap, Robots | **WAJIB DIGANTI** | URL HTTPS domain final | `index.html`, `pages/*.html`, `sitemap.xml`, `robots.txt` | Ganti `https://www.rodakencana-demo.example` | Periksa source tiap halaman & XML |
| Integrasi pengiriman formulir & database | **BUTUH PIHAK KETIGA** | Backend / Formspree / email API | `assets/js/main.js`, `pages/detail.html`, `pages/syarat.html` | Saat ini validasi frontend-only (BELUM AKTIF kirim email) | Uji submit form setelah integrasi |
| Google Analytics / GTM / Meta Pixel | **TIDAK DIGUNAKAN** | Measurement ID (jika diminta) | Tidak terpasang di file HTML | Tambahkan manual bila diperlukan pelanggan | Uji melalui Tag Assistant |
| Sistem booking otomatis / login / payment gateway | **TIDAK DIGUNAKAN** | Tidak termasuk paket Basic | Tidak ada | Di luar ruang lingkup paket Basic | N/A |

---

## 2. Daftar 8 Aset Foto Aktual (`assets/images/`)

| No | File | Fungsi | Rasio Disarankan | Dipakai Pada |
|---|---|---|---|---|
| 1 | `hero-suv-villa.jpg` | Hero Beranda & Vanguard Signature SUV | `16:9` / `4:3` | `index.html`, `katalog.html`, `detail.html` |
| 2 | `mpv-family.jpg` | Granada MPV Touring | `4:3` | `katalog.html`, `detail.html`, `index.html` |
| 3 | `city-hatchback.jpg` | Avenida City Hatchback | `4:3` | `katalog.html`, `detail.html` |
| 4 | `suv-obsidian.jpg` | Meridian SUV AWD | `4:3` | `katalog.html`, `detail.html` |
| 5 | `ev-crossover.jpg` | Voltara EV Crossover | `4:3` | `katalog.html`, `detail.html` |
| 6 | `sedan-executive.jpg` | Bramantya Executive Sedan | `4:3` | `katalog.html`, `detail.html`, `index.html` |
| 7 | `interior-cabin.jpg` | Interior kabin bersih | `4:3` | `pages/tentang.html`, `pages/detail.html` |
| 8 | `chauffeur-arrival.jpg` | Layanan pengemudi eksekutif | `4:3` | `pages/tentang.html`, `pages/paket.html` |

---

## 3. Bahasa Indonesia & Inggris (`assets/js/translations.js`)

- Bahasa default ditetapkan di `assets/js/main.js` (`return SUPPORTED_LANGS.includes(saved) ? saved : 'id';`).
- Seluruh kamus teks ID/EN disimpan dalam `window.RK_TRANSLATIONS.id` dan `window.RK_TRANSLATIONS.en`.
- Data kendaraan bilingual disimpan di `window.RK_FLEET`.
- Saat mengganti konten, pastikan teks statis di HTML (fallback awal) dan teks di `translations.js` sama-sama diperbarui agar tidak terjadi perbedaan saat halaman dimuat ulang.

---

## 7A. Panduan Penggantian Kode SEO Aktual (Per Halaman HTML)

> **Penting:** Setiap potongan **KODE SAAT INI** disalin persis dari file final di folder `RODA_KENCANA_WEBSITE/`. Pertahankan tag `<link rel="stylesheet">`, `<script>`, atribut `data-i18n`, dan struktur halaman lainnya.

### A. Halaman 01 — `index.html` (Beranda)

**Bagian: Title Tag — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>Roda Kencana`

KODE SAAT INI:
```html
    <title>Roda Kencana — Rental Mobil Eksekutif &amp; Keluarga</title>
```

KODE PENGGANTI:
```html
    <title>GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_JUDUL_UNIK_BERANDA</title>
```

Yang diganti: teks di antara `<title>` dan `</title>` (jangan hapus tag `<title>`). Perbarui juga `home.metaTitle` di `assets/js/translations.js` agar sinkron saat bahasa diganti.  
Pemeriksaan: buka `index.html` di browser dan pastikan judul tab sesuai brand final.

---

**Bagian: Meta Description — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
    <meta name="description" content="Layanan sewa mobil khusus armada roda empat dengan pilihan City Car, MPV, SUV, Sedan eksekutif, dan mobil listrik. Tersedia lepas kunci atau dengan sopir." />
```

KODE PENGGANTI:
```html
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_RENTAL_MOBIL_DI_HALAMAN_BERANDA" />
```

Yang diganti: hanya nilai `content`. Perbarui juga `home.metaDesc` di `assets/js/translations.js`.  
Pemeriksaan: view-source `index.html`, pastikan deskripsi baru muncul satu kali dan tidak terpotong.

---

**Bagian: Canonical URL & Meta Robots — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/" />
```

KODE PENGGANTI:
```html
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```

Yang diganti: ganti `www.rodakencana-demo.example` dengan domain final HTTPS. Biarkan `index, follow` agar halaman boleh diindeks.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser dan mengarah ke halaman utama domain final.

---

**Bagian: Open Graph & Twitter Card — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
    <meta property="og:title" content="Roda Kencana — Rental Mobil Eksekutif &amp; Keluarga" />
    <meta property="og:description" content="Layanan sewa mobil khusus armada roda empat dengan pilihan City Car, MPV, SUV, Sedan eksekutif, dan mobil listrik." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.rodakencana-demo.example/" />
    <meta property="og:image" content="https://www.rodakencana-demo.example/assets/images/hero-suv-villa.jpg" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Roda Kencana — Rental Mobil Eksekutif &amp; Keluarga" />
    <meta name="twitter:description" content="Sewa mobil penumpang kelas harian hingga eksekutif dengan tarif transparan." />
    <meta name="twitter:image" content="https://www.rodakencana-demo.example/assets/images/hero-suv-villa.jpg" />
```

KODE PENGGANTI:
```html
    <meta property="og:title" content="GANTI_DENGAN_JUDUL_BERANDA_BRAND_FINAL" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_BERANDA" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-suv-villa.jpg" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_BERANDA_BRAND_FINAL" />
    <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_TWITTER" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-suv-villa.jpg" />
```

Yang diganti: nilai `content` pada judul, deskripsi, URL halaman, dan URL absolut gambar preview.  
Pemeriksaan: uji URL publik dengan debugger sosial setelah website online.

---

**Bagian: Structured Data JSON-LD (`AutoRental`) — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "AutoRental",
        "name": "Roda Kencana",
        "description": "Layanan rental mobil penumpang lepas kunci atau dengan sopir.",
        "url": "https://www.rodakencana-demo.example/",
        "image": "https://www.rodakencana-demo.example/assets/images/hero-suv-villa.jpg",
        "telephone": "+62-812-3456-7890",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Kemang Raya No. 88",
          "addressLocality": "Jakarta Selatan",
          "postalCode": "12730",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Su 06:00-22:00"
      }
    </script>
```

KODE PENGGANTI:
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "AutoRental",
        "name": "GANTI_DENGAN_NAMA_BRAND",
        "description": "GANTI_DENGAN_DESKRIPSI_LAYANAN_RENTAL_MOBIL",
        "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
        "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-suv-villa.jpg",
        "telephone": "GANTI_DENGAN_NOMOR_TELEPON_ASLI",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN",
          "addressLocality": "GANTI_DENGAN_KOTA",
          "postalCode": "GANTI_DENGAN_KODE_POS",
          "addressCountry": "ID"
        },
        "openingHours": "GANTI_DENGAN_JAM_OPERASIONAL"
      }
    </script>
```

Yang diganti: nilai string JSON saja (pertahankan tanda kutip dan koma). Jangan tambahkan rating/review fiktif.  
Pemeriksaan: uji menggunakan Rich Results Test setelah domain aktif.

---

**Bagian: Heading H1 & Alt Text Gambar Hero — Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `data-i18n="home.h1"` dan `hero-suv-villa.jpg`

KODE SAAT INI:
```html
              <h1 class="display-xl" style="margin-top:0.85rem;" data-i18n="home.h1">Standar baru perjalanan dengan mobil pilihan yang terawat.</h1>
```

KODE PENGGANTI:
```html
              <h1 class="display-xl" style="margin-top:0.85rem;" data-i18n="home.h1">GANTI_DENGAN_HEADLINE_UTAMA_BISNIS_MOBIL</h1>
```

KODE SAAT INI (Alt Text Hero):
```html
            <img src="assets/images/hero-suv-villa.jpg" alt="Vanguard Signature SUV putih mutiara terparkir di depan paviliun arsitektural" width="1408" height="792" />
```

KODE PENGGANTI:
```html
            <img src="assets/images/hero-suv-villa.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_MOBIL_HERO" width="1408" height="792" />
```

Yang diganti: teks H1 (sinkronkan dengan `home.h1` di `assets/js/translations.js`) dan nilai `alt`. Pertahankan `width`, `height`, dan `data-i18n`.

---

### B. Halaman 02 — `pages/tentang.html` (Tentang Rental)

**File:** `pages/tentang.html` | **Cari:** `<title>Tentang Kami` / `name="description"` / `rel="canonical"` / `property="og:title"`

KODE SAAT INI:
```html
    <title>Tentang Kami — Roda Kencana Rental Mobil</title>
    <meta name="description" content="Profil penyedia layanan sewa mobil Roda Kencana, standar perawatan armada roda empat, area operasional, dan komitmen ketepatan waktu." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/pages/tentang.html" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
    <meta property="og:title" content="Tentang Kami — Roda Kencana Rental Mobil" />
    <meta property="og:description" content="Profil penyedia layanan sewa mobil Roda Kencana, standar perawatan armada roda empat, dan area operasional." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.rodakencana-demo.example/pages/tentang.html" />
    <meta property="og:image" content="https://www.rodakencana-demo.example/assets/images/interior-cabin.jpg" />
```

KODE PENGGANTI:
```html
    <title>Tentang Kami — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_RENTAL_MOBIL" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
    <meta property="og:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TENTANG_KAMI" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-cabin.jpg" />
```

**Alt Text Gambar — `pages/tentang.html`** | **Cari:** `interior-cabin.jpg` & `chauffeur-arrival.jpg`

KODE SAAT INI:
```html
            <img src="../assets/images/interior-cabin.jpg" alt="Interior kulit hangat dan bersih dari kabin mobil sewa Roda Kencana" loading="lazy" width="1200" height="900" />
```

KODE PENGGANTI:
```html
            <img src="../assets/images/interior-cabin.jpg" alt="GANTI_DENGAN_ALT_INTERIOR_MOBIL" loading="lazy" width="1200" height="900" />
```

---

### C. Halaman 03 — `pages/katalog.html` (Katalog Kendaraan)

**File:** `pages/katalog.html` | **Cari:** `<title>Katalog Armada`

KODE SAAT INI:
```html
    <title>Katalog Armada Mobil — Roda Kencana</title>
    <meta name="description" content="Jelajahi 6 pilihan armada mobil sewa: City Car, MPV keluarga, SUV premium, Sedan eksekutif, dan mobil listrik lengkap dengan harga harian dan kapasitas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/pages/katalog.html" />
```

KODE PENGGANTI:
```html
    <title>Katalog Armada Mobil — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_ARMADA_MOBIL" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html" />
```

*(Catatan: alt text kartu armada pada `pages/katalog.html` dikendalikan secara dinamis oleh properti `alt.id` dan `alt.en` pada `window.RK_FLEET` di `assets/js/translations.js`.)*

---

### D. Halaman 04 — `pages/detail.html` (Detail Kendaraan)

**File:** `pages/detail.html` | **Cari:** `<title>Detail Kendaraan`

KODE SAAT INI:
```html
    <title>Detail Kendaraan — Roda Kencana Rental Mobil</title>
    <meta name="description" content="Spesifikasi lengkap, kapasitas kursi, bagasi, fitur kabin, estimasi biaya harian hingga bulanan, dan formulir permintaan konfirmasi unit mobil." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/pages/detail.html" />
```

KODE PENGGANTI:
```html
    <title>Detail Kendaraan — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_DETAIL_UNIT_MOBIL" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail.html" />
```

*(Sinkronkan `detail.metaTitle` dan `detail.metaDesc` di `assets/js/translations.js`.)*

---

### E. Halaman 05 — `pages/paket.html` (Paket Sewa)

**File:** `pages/paket.html` | **Cari:** `<title>Paket Sewa`

KODE SAAT INI:
```html
    <title>Paket Sewa Mobil — Roda Kencana</title>
    <meta name="description" content="Pilihan paket sewa mobil harian, mingguan, dan bulanan lengkap dengan rincian fasilitas, opsi sopir, serta perbandingan biaya demo." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/pages/paket.html" />
```

KODE PENGGANTI:
```html
    <title>Paket Sewa Mobil — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PAKET_SEWA_HARIAN_MINGGUAN_BULANAN" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html" />
```

*(Sinkronkan `packages.metaTitle` dan `packages.metaDesc` di `assets/js/translations.js`.)*

---

### F. Halaman 06 — `pages/syarat.html` (Syarat Penyewaan & Kontak)

**File:** `pages/syarat.html` | **Cari:** `<title>Syarat Penyewaan`

KODE SAAT INI:
```html
    <title>Syarat Penyewaan &amp; Kontak — Roda Kencana</title>
    <meta name="description" content="Dokumen wajib sewa mobil lepas kunci, usia minimum, deposit jaminan, ketentuan penggunaan, FAQ, lokasi peta contoh, dan formulir kontak." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.rodakencana-demo.example/pages/syarat.html" />
```

KODE PENGGANTI:
```html
    <title>Syarat Penyewaan &amp; Kontak — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_SYARAT_SEWA_DAN_KONTAK" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat.html" />
```

**Lokasi Google Maps — `pages/syarat.html`** | **Cari:** `maps.google.com/maps`

KODE SAAT INI:
```html
              <iframe
                src="https://maps.google.com/maps?q=Kemang%20Raya%20Jakarta%20Selatan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                title="Peta lokasi kantor contoh Roda Kencana Jakarta Selatan"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```

KODE PENGGANTI:
```html
              <iframe
                src="https://maps.google.com/maps?q=GANTI_DENGAN_ALAMAT_URL_ENCODED&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Peta lokasi kantor GANTI_DENGAN_NAMA_BRAND"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```

**JSON-LD pada halaman 02–06**: **TIDAK DIGUNAKAN** (JSON-LD `AutoRental` utama dipasang satu kali di `index.html`).  
**Favicon**: seluruh halaman memakai `favicon.svg` (di root untuk `index.html`, dan `../favicon.svg` untuk semua file di `pages/`).

---

## 8. Pembaruan `sitemap.xml` & `robots.txt`

Setelah domain final aktif, ganti seluruh kemunculan `https://www.rodakencana-demo.example` di `sitemap.xml` dan `robots.txt` dengan domain HTTPS asli pelanggan. Lalu verifikasi kepemilikan domain di Google Search Console dan kirimkan `sitemap.xml`.

## 9. Pemeriksaan Akhir

1. Cari kata `rodakencana-demo.example`, `6281234567890`, dan `Alamat Contoh` di seluruh folder untuk memastikan tidak ada data demo tersisa.
2. Periksa setiap halaman pada desktop, tablet, dan HP; uji pengalih bahasa `ID / EN`, tombol WhatsApp, peta, filter, kalkulator, dan FAQ.
3. Pastikan tidak ada link rusak maupun error JavaScript di Console browser.
