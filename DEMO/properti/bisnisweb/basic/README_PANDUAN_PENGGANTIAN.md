# Panduan Penggantian Konten, Foto, & SEO — Titik Huni (D043)

Panduan ini mengikuti struktur aktual paket `Titik_Huni_WEBSITE/` (**6 halaman HTML** dan **8 foto lokal** di `assets/images/`).

> **Penting:** Untuk mengubah teks yang terlihat pada tombol, judul halaman yang diterjemahkan secara dinamis, katalog listing, maupun data proyek, Anda **wajib** memperbarui juga `assets/js/translations.js` agar versi **ID** dan **EN** tetap sinkron dengan `<title>` dan `<meta name="description">` di file HTML.

---

## 1. Inventaris 8 Foto Lokal (`assets/images/`)

| No | Nama File | Dimensi | Asal Aset | Penggunaan Utama |
|---|---|---|---|---|
| 01 | `assets/images/01-hero-residence.jpg` | 1376×768 | Visual utama arsitektur (AI/demo) | Hero `index.html`, listing `Loka Residence`, proyek `Dharmawangsa Grove` |
| 02 | `assets/images/02-interior-living.jpg` | 1200×896 | Visual utama interior (AI/demo) | `pages/profil.html`, listing `Sena Courtyard`, galeri detail |
| 03 | `assets/images/03-urban-apartment.jpg` | 1200×896 | Visual apartemen (AI/demo) | Listing `Arka Sky Suite`, Open Graph `pages/katalog.html` |
| 04 | `assets/images/04-commercial-space.jpg` | 1200×896 | Visual ruang komersial (AI/demo) | Listing `Paviliun Komersial Barat`, proyek `Paviliun Timur` |
| 05 | `assets/images/05-masterplan-district.jpg` | 1376×768 | Visual kawasan hijau (AI/demo) | Band editorial `index.html`, listing `Kavling Hutan Utara`, `Sena Valley` |
| 06 | `assets/images/06-kitchen-limestone.jpg` | 1200×896 | Visual dapur batu kapur (AI/demo) | `pages/tipe-unit-denah.html`, galeri detail |
| 07 | `assets/images/07-courtyard-louvers.jpg` | 960×720 | **Crop detail arsitektural** dari `01-hero-residence.jpg` | Band editorial material `index.html`, galeri detail |
| 08 | `assets/images/08-garden-window.jpg` | 960×720 | **Crop detail arsitektural** dari `02-interior-living.jpg` | Konsep kawasan `pages/proyek-kawasan.html`, listing `Teras Timur` |

> **Transparansi Aset:** File `07-courtyard-louvers.jpg` dan `08-garden-window.jpg` merupakan *crop* editorial beresolusi tajam dari foto `01` dan `02` agar total aset tetap tepat **8 file `.jpg`**. Ganti keduanya dengan foto aktual lahan, unit contoh, atau detail fasilitas proyek Anda saat serah terima konten klien.

**Cara mengganti foto:** Simpan foto baru dengan **nama file yang persis sama** (mis. `01-hero-residence.jpg`) dan rasio aspek mendekati tabel di atas agar pemotongan `object-fit: cover` tetap rapi.

---

## 2. Daftar Item Penggantian SEO Verbatim (Semua 6 Halaman HTML)

Catatan elemen SEO yang **TIDAK DIGUNAKAN** pada paket ini:
- `<meta name="keywords">` — **TIDAK DIGUNAKAN** (diabaikan mesin pencari modern).
- `<link rel="alternate" hreflang="...">` — **TIDAK DIGUNAKAN** (bilingual memakai kamus JS sisi klien tanpa subfolder URL `/en/`).
- JSON-LD `Product` / `AggregateRating` — **TIDAK DIGUNAKAN** (agar tidak menampilkan klaim rating fiktif).

---

### A. `index.html` (Root folder)

#### A1. Title & Meta Description
- **Lokasi:** `Titik_Huni_WEBSITE/index.html` (di dalam `<head>`)
- **Kata kunci pencarian (Ctrl+F):** `Titik Huni — Hunian`
- **Kode saat ini:**
```html
    <title>Titik Huni — Hunian &amp; Properti Terkurasi Bergaya Arsitektural</title>
    <meta
      name="description"
      content="Titik Huni menghadirkan rumah tapak, apartemen berdensitas rendah, kavling siap bangun, dan ruang komersial berdesain batu kapur, hutan tropis, dan tembaga redup."
    />
```
- **Instruksi posisi pemasangan:** Ganti langsung blok `<title>` dan `<meta name="description">` tersebut di posisi yang sama.
- **Kode pengganti:**
```html
    <title>GANTI_NAMA_BRAND — GANTI_TAGLINE_UTAMA_PROPERTI</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_SINGKAT_BISNIS_PROPERTI_ANDA_140_SAMPAI_160_KARAKTER"
    />
```
- **Boleh diubah:** Isi teks di antara `<title>...</title>` dan nilai `content="..."`.
- **Tidak boleh diubah:** Nama tag `<title>`, `<meta>`, atribut `name="description"`, dan tanda kutip penutup.
- **Pemeriksaan:** Buka `index.html` di browser, cek judul tab browser, lalu pastikan nilai `meta.index.title` & `meta.index.desc` di `assets/js/translations.js` ikut diperbarui.

#### A2. Meta Robots & Canonical
- **Lokasi:** `Titik_Huni_WEBSITE/index.html`
- **Kata kunci pencarian (Ctrl+F):** `rel="canonical"`
- **Kode saat ini:**
```html
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/index.html" />
```
- **Instruksi posisi pemasangan:** Ganti URL domain placeholder tepat di atribut `href`.
- **Kode pengganti:**
```html
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
```
- **Boleh diubah:** `https://www.titikhuni.example` menjadi domain HTTPS resmi Anda.
- **Tidak boleh diubah:** `rel="canonical"` dan `content="index, follow"` (kecuali Anda memang ingin menyembunyikan situs sementara dari Google).
- **Pemeriksaan:** Klik kanan → *View Page Source*, pastikan URL canonical dapat dibuka tanpa error 404.

#### A3. Open Graph & Twitter Card
- **Lokasi:** `Titik_Huni_WEBSITE/index.html`
- **Kata kunci pencarian (Ctrl+F):** `og:site_name`
- **Kode saat ini:**
```html
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Titik Huni — Hunian &amp; Properti Terkurasi Bergaya Arsitektural" />
    <meta
      property="og:description"
      content="Kurasi rumah tapak, apartemen berdensitas rendah, tanah kavling, dan paviliun komersial di kawasan hijau pilihan."
    />
    <meta property="og:url" content="https://www.titikhuni.example/index.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/01-hero-residence.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Titik Huni — Hunian &amp; Properti Terkurasi Bergaya Arsitektural" />
    <meta
      name="twitter:description"
      content="Kurasi rumah tapak, apartemen berdensitas rendah, tanah kavling, dan paviliun komersial di kawasan hijau pilihan."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/01-hero-residence.jpg" />
```
- **Instruksi posisi pemasangan:** Ganti langsung seluruh blok tag `og:*` dan `twitter:*` di dalam `<head>`.
- **Kode pengganti:**
```html
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_SHARING_BERANDA" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_BERANDA"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residence.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_SHARING_BERANDA" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_BERANDA"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residence.jpg" />
```
- **Boleh diubah:** Nilai `content="..."` untuk nama brand, judul, deskripsi, domain final, dan nama gambar bila berubah.
- **Tidak boleh diubah:** Nama atribut `property="og:*"`, `name="twitter:*"`, serta `summary_large_image`.
- **Pemeriksaan:** Uji tautan situs di pratinjau WhatsApp/Facebook Sharing Debugger setelah deploy online.

#### A4. Favicon
- **Lokasi:** `Titik_Huni_WEBSITE/index.html` (serta di ke-5 file dalam `pages/` menggunakan `../favicon.svg`)
- **Kata kunci pencarian (Ctrl+F):** `favicon.svg`
- **Kode saat ini:**
```html
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
- **Instruksi posisi pemasangan:** Pertahankan tag tersebut jika Anda mengganti isi file `favicon.svg`, atau ganti `href` bila beralih ke PNG/ICO.
- **Kode pengganti:**
```html
    <link rel="icon" type="image/svg+xml" href="GANTI_PATH_FAVICON_FINAL.svg" />
```
- **Boleh diubah:** `href` dan `type` (mis. `image/png` jika memakai `favicon.png`).
- **Tidak boleh diubah:** `rel="icon"`.
- **Pemeriksaan:** Buka tab browser dan pastikan ikon baru tampil tanpa error 404 di tab *Network* DevTools.

#### A5. JSON-LD Schema (`RealEstateAgent`)
- **Lokasi:** `Titik_Huni_WEBSITE/index.html`
- **Kata kunci pencarian (Ctrl+F):** `application/ld+json`
- **Kode saat ini:**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        "name": "Titik Huni",
        "url": "https://www.titikhuni.example/",
        "image": "https://www.titikhuni.example/assets/images/01-hero-residence.jpg",
        "telephone": "+62-813-9876-5432",
        "email": "halo@titikhuni.example",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Dharmawangsa Raya No. 22",
          "addressLocality": "Jakarta Selatan",
          "postalCode": "12160",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Sa 09:00-17:30"
      }
    </script>
```
- **Instruksi posisi pemasangan:** Ganti nilai di dalam objek JSON tanpa menghapus tanda koma maupun tanda kutip ganda.
- **Kode pengganti:**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        "name": "GANTI_NAMA_BRAND",
        "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
        "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residence.jpg",
        "telephone": "GANTI_NOMOR_TELEPON_FORMAT_INTERNASIONAL",
        "email": "GANTI_EMAIL_RESMI",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GANTI_ALAMAT_JALAN",
          "addressLocality": "GANTI_KOTA",
          "postalCode": "GANTI_KODE_POS",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Sa 09:00-17:30"
      }
    </script>
```
- **Boleh diubah:** Nilai string nama, URL, gambar, telepon, email, alamat, dan jam buka.
- **Tidak boleh diubah:** `@context`, `@type`, nama properti JSON, tanda kurung kurawal, dan koma pemisah.
- **Pemeriksaan:** Validasi menggunakan Google Rich Results Test atau Schema.org Validator.

#### A6. Heading `<h1>` & Atribut `alt` Foto Utama
- **Lokasi:** `Titik_Huni_WEBSITE/index.html`
- **Kata kunci pencarian (Ctrl+F):** `hero-title`
- **Kode saat ini:**
```html
              <h1 class="hero-title" data-i18n="home.title">Ruang tinggal yang dirancang untuk bertahan lintas waktu.</h1>
```
- **Instruksi posisi pemasangan:** Ganti teks default di antara tag `<h1>...</h1>`, lalu samakan dengan key `home.title` di `assets/js/translations.js`.
- **Kode pengganti:**
```html
              <h1 class="hero-title" data-i18n="home.title">GANTI_JUDUL_UTAMA_H1_BERANDA</h1>
```
- **Boleh diubah:** Teks di antara tag `<h1>`.
- **Tidak boleh diubah:** Atribut `data-i18n="home.title"` (bila fitur bilingual tetap dipakai).
- **Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` di `index.html`.

- **Kata kunci pencarian (Ctrl+F):** `01-hero-residence.jpg`
- **Kode saat ini:**
```html
          <img
            src="assets/images/01-hero-residence.jpg"
            alt="Fasad rumah modern batu kapur dengan kisi tembaga redup dan kolam refleksi di tengah pepohonan hijau Titik Huni"
            width="1376"
            height="768"
          />
```
- **Kode pengganti:**
```html
          <img
            src="assets/images/01-hero-residence.jpg"
            alt="GANTI_DESKRIPSI_FOTO_UTAMA_SESUAI_PROYEK_ANDA"
            width="1376"
            height="768"
          />
```
- **Boleh diubah:** Nilai `alt`, `width`, `height` (sesuaikan dengan foto asli).
- **Tidak boleh diubah:** `src` jika nama file tetap sama.
- **Pemeriksaan:** Muat ulang halaman dan pastikan gambar tajam serta teks `alt` deskriptif.

---

### B. `pages/profil.html`

#### B1. Title, Meta Description, Robots, Canonical, OG & Twitter
- **Lokasi:** `Titik_Huni_WEBSITE/pages/profil.html`
- **Kata kunci pencarian (Ctrl+F):** `Profil Developer`
- **Kode saat ini:**
```html
    <title>Profil Developer &amp; Agen — Titik Huni</title>
    <meta
      name="description"
      content="Mengenal filosofi arsitektur, pengalaman pengembangan, legalitas demo, layanan pendampingan, dan lokasi galeri Titik Huni di Jakarta Selatan."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/pages/profil.html" />
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Profil Developer &amp; Agen — Titik Huni" />
    <meta
      property="og:description"
      content="Profil pengembang, legalitas demo, layanan kurasi properti, dan peta lokasi galeri Titik Huni."
    />
    <meta property="og:url" content="https://www.titikhuni.example/pages/profil.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/02-interior-living.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Profil Developer &amp; Agen — Titik Huni" />
    <meta
      name="twitter:description"
      content="Profil pengembang, legalitas demo, layanan kurasi properti, dan peta lokasi galeri Titik Huni."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/02-interior-living.jpg" />
```
- **Instruksi posisi pemasangan:** Ganti langsung seluruh blok meta tersebut di dalam `<head>`.
- **Kode pengganti:**
```html
    <title>GANTI_JUDUL_HALAMAN_PROFIL — GANTI_NAMA_BRAND</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_PROFIL_DEVELOPER_ATAU_AGEN_ANDA"
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html" />
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_HALAMAN_PROFIL — GANTI_NAMA_BRAND" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_PROFIL"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-living.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_HALAMAN_PROFIL — GANTI_NAMA_BRAND" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_PROFIL"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-living.jpg" />
```
- **Boleh diubah:** Teks judul, deskripsi, nama brand, dan URL domain final.
- **Tidak boleh diubah:** Nama tag & atribut SEO.
- **Pemeriksaan:** Pastikan URL canonical & `og:url` sama persis dan sinkron dengan `meta.profil.*` di `assets/js/translations.js`.

#### B2. JSON-LD `Organization`
- **Lokasi:** `Titik_Huni_WEBSITE/pages/profil.html`
- **Kata kunci pencarian (Ctrl+F):** `PT Titik Huni Nusantara`
- **Kode saat ini:**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Titik Huni",
        "legalName": "PT Titik Huni Nusantara (Demo)",
        "url": "https://www.titikhuni.example/pages/profil.html",
        "telephone": "+62-813-9876-5432",
        "email": "halo@titikhuni.example",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Dharmawangsa Raya No. 22",
          "addressLocality": "Jakarta Selatan",
          "postalCode": "12160",
          "addressCountry": "ID"
        }
      }
    </script>
```
- **Kode pengganti:**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "GANTI_NAMA_BRAND",
        "legalName": "GANTI_NAMA_BADAN_HUKUM_RESMI",
        "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html",
        "telephone": "GANTI_NOMOR_TELEPON_RESMI",
        "email": "GANTI_EMAIL_RESMI",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GANTI_ALAMAT_KANTOR",
          "addressLocality": "GANTI_KOTA",
          "postalCode": "GANTI_KODE_POS",
          "addressCountry": "ID"
        }
      }
    </script>
```
- **Boleh diubah:** Nilai string perusahaan resmi.
- **Tidak boleh diubah:** Struktur JSON, `@context`, `@type`.
- **Pemeriksaan:** Validasi JSON agar tidak ada koma berlebih atau tanda kutip hilang.

#### B3. Peta Lokasi (Embed `iframe`)
- **Lokasi:** `Titik_Huni_WEBSITE/pages/profil.html`
- **Kata kunci pencarian (Ctrl+F):** `openstreetmap.org/export/embed`
- **Kode saat ini:**
```html
                <iframe
                  title="Peta Lokasi Galeri Pemasaran Titik Huni (Demo)"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=106.7980%2C-6.2620%2C106.8140%2C-6.2500&amp;layer=mapnik&amp;marker=-6.2560%2C106.8060"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
```
- **Instruksi posisi pemasangan:** Ganti atribut `src` dengan URL embed Google Maps atau OpenStreetMap kantor/galeri resmi Anda.
- **Kode pengganti:**
```html
                <iframe
                  title="Peta Lokasi Galeri Pemasaran GANTI_NAMA_BRAND"
                  src="GANTI_URL_EMBED_GOOGLE_MAPS_ATAU_OSM_RESMI"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
```
- **Boleh diubah:** `title` dan `src`.
- **Tidak boleh diubah:** `loading="lazy"` dan `referrerpolicy`.
- **Pemeriksaan:** Buka `pages/profil.html` di browser dan pastikan pin peta mengarah ke alamat yang benar.

#### B4. Heading `<h1>` & `alt` Foto
- **Lokasi:** `Titik_Huni_WEBSITE/pages/profil.html`
- **Kata kunci pencarian (Ctrl+F):** `profil.title`
- **Kode saat ini:**
```html
            <h1 data-i18n="profil.title">Merancang kawasan hunian dengan ketenangan dan kejujuran material.</h1>
```
- **Kode pengganti:**
```html
            <h1 data-i18n="profil.title">GANTI_JUDUL_H1_PROFIL</h1>
```
- **Boleh diubah:** Teks di dalam `<h1>` (dan sinkronkan di `translations.js` key `profil.title`).
- **Tidak boleh diubah:** Atribut `data-i18n="profil.title"`.
- **Pemeriksaan:** Pastikan satu `<h1>` dan tetap terbaca baik pada mobile.

---

### C. `pages/katalog.html`

#### C1. Title, Meta Description, Robots, Canonical, OG & Twitter
- **Lokasi:** `Titik_Huni_WEBSITE/pages/katalog.html`
- **Kata kunci pencarian (Ctrl+F):** `Katalog Properti — Rumah`
- **Kode saat ini:**
```html
    <title>Katalog Properti — Rumah, Apartemen, Tanah &amp; Komersial | Titik Huni</title>
    <meta
      name="description"
      content="Jelajahi pilihan rumah tapak, apartemen, tanah kavling, dan paviliun komersial Titik Huni dengan filter tipe serta lokasi kawasan."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/pages/katalog.html" />
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Katalog Properti — Rumah, Apartemen, Tanah &amp; Komersial | Titik Huni" />
    <meta
      property="og:description"
      content="Saring listing rumah, apartemen, kavling tanah, dan ruang komersial Titik Huni berdasarkan tipe dan lokasi."
    />
    <meta property="og:url" content="https://www.titikhuni.example/pages/katalog.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/03-urban-apartment.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Katalog Properti — Titik Huni" />
    <meta
      name="twitter:description"
      content="Saring listing rumah, apartemen, kavling tanah, dan ruang komersial Titik Huni berdasarkan tipe dan lokasi."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/03-urban-apartment.jpg" />
```
- **Kode pengganti:**
```html
    <title>GANTI_JUDUL_KATALOG | GANTI_NAMA_BRAND</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_KATALOG_PROPERTI_ANDA"
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html" />
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_KATALOG | GANTI_NAMA_BRAND" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_KATALOG"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-urban-apartment.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_KATALOG — GANTI_NAMA_BRAND" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_KATALOG"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-urban-apartment.jpg" />
```
- **Boleh diubah:** Seluruh teks judul, deskripsi, dan domain final.
- **Tidak boleh diubah:** Nama tag, atribut `property`/`name`, dan struktur URL `/pages/katalog.html`.
- **Pemeriksaan:** Uji filter tipe & lokasi lalu cek teks `alt` dinamis di `window.TITIK_PROPERTIES` (`assets/js/translations.js`).

#### C2. Heading `<h1>`
- **Lokasi:** `Titik_Huni_WEBSITE/pages/katalog.html`
- **Kata kunci pencarian (Ctrl+F):** `katalog.title`
- **Kode saat ini:**
```html
            <h1 data-i18n="katalog.title">Temukan rumah, apartemen, tanah, atau ruang komersial.</h1>
```
- **Kode pengganti:**
```html
            <h1 data-i18n="katalog.title">GANTI_JUDUL_H1_KATALOG</h1>
```
- **Boleh diubah:** Teks di antara `<h1>` (sinkronkan dengan `katalog.title` di `assets/js/translations.js`).
- **Tidak boleh diubah:** Atribut `data-i18n`.
- **Pemeriksaan:** Ganti bahasa `ID ↔ EN` untuk memastikan teks terbarui konsisten.

---

### D. `pages/detail-properti.html`

#### D1. Title, Meta Description, Robots, Canonical, OG & Twitter
- **Lokasi:** `Titik_Huni_WEBSITE/pages/detail-properti.html`
- **Kata kunci pencarian (Ctrl+F):** `Detail Properti &amp; Jadwal`
- **Kode saat ini:**
```html
    <title>Detail Properti &amp; Jadwal Kunjungan — Titik Huni</title>
    <meta
      name="description"
      content="Spesifikasi lengkap, luas tanah dan bangunan, kamar tidur, harga demo, status ketersediaan, serta formulir konsultasi properti Titik Huni."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/pages/detail-properti.html" />
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Detail Properti &amp; Jadwal Kunjungan — Titik Huni" />
    <meta
      property="og:description"
      content="Tinjau galeri foto, spesifikasi arsitektural, harga indikatif demo, dan jadwalkan kunjungan privat Titik Huni."
    />
    <meta property="og:url" content="https://www.titikhuni.example/pages/detail-properti.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/01-hero-residence.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Detail Properti — Titik Huni" />
    <meta
      name="twitter:description"
      content="Tinjau galeri foto, spesifikasi arsitektural, harga indikatif demo, dan jadwalkan kunjungan privat Titik Huni."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/01-hero-residence.jpg" />
```
- **Kode pengganti:**
```html
    <title>GANTI_JUDUL_DETAIL_PROPERTI — GANTI_NAMA_BRAND</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_DETAIL_DAN_KONSULTASI_PROPERTI"
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html" />
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_DETAIL_PROPERTI — GANTI_NAMA_BRAND" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_DETAIL"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residence.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_DETAIL_PROPERTI — GANTI_NAMA_BRAND" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_DETAIL"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residence.jpg" />
```
- **Boleh diubah:** Teks judul, deskripsi, dan domain final.
- **Tidak boleh diubah:** Atribut `id` pada elemen dinamis (`detail-title`, `detail-img-main`, dll.).
- **Pemeriksaan:** Uji `?property=sena-courtyard` dan pastikan gambar, harga, serta spesifikasi ikut berubah.

#### D2. Fallback `<h1>` & Atribut `alt` Foto Utama
- **Lokasi:** `Titik_Huni_WEBSITE/pages/detail-properti.html`
- **Kata kunci pencarian (Ctrl+F):** `detail-title`
- **Kode saat ini:**
```html
              <h1 id="detail-title">Loka Residence Blok A</h1>
```
- **Kode pengganti:**
```html
              <h1 id="detail-title">GANTI_NAMA_PROPERTI_UTAMA</h1>
```
- **Boleh diubah:** Teks fallback sebelum JavaScript memuat data `TITIK_PROPERTIES`.
- **Tidak boleh diubah:** `id="detail-title"`.
- **Pemeriksaan:** Muat ulang halaman dan pastikan nama properti dari `translations.js` muncul rapi.

---

### E. `pages/proyek-kawasan.html`

#### E1. Title, Meta Description, Robots, Canonical, OG & Twitter
- **Lokasi:** `Titik_Huni_WEBSITE/pages/proyek-kawasan.html`
- **Kata kunci pencarian (Ctrl+F):** `Proyek &amp; Kawasan — Konsep`
- **Kode saat ini:**
```html
    <title>Proyek &amp; Kawasan — Konsep &amp; Progres Pengembangan | Titik Huni</title>
    <meta
      name="description"
      content="Tinjau daftar proyek, konsep ruang hijau kawasan, fasilitas lingkungan, dan progres pembangunan ilustratif Titik Huni."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/pages/proyek-kawasan.html" />
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Proyek &amp; Kawasan — Titik Huni" />
    <meta
      property="og:description"
      content="Daftar proyek aktif, konsep lanskap hijau, fasilitas lingkungan, dan progres pembangunan demo Titik Huni."
    />
    <meta property="og:url" content="https://www.titikhuni.example/pages/proyek-kawasan.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/05-masterplan-district.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Proyek &amp; Kawasan — Titik Huni" />
    <meta
      name="twitter:description"
      content="Daftar proyek aktif, konsep lanskap hijau, fasilitas lingkungan, dan progres pembangunan demo Titik Huni."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/05-masterplan-district.jpg" />
```
- **Kode pengganti:**
```html
    <title>GANTI_JUDUL_PROYEK_KAWASAN | GANTI_NAMA_BRAND</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_PROYEK_DAN_KAWASAN_ANDA"
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html" />
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_PROYEK_KAWASAN — GANTI_NAMA_BRAND" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_PROYEK"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-masterplan-district.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_PROYEK_KAWASAN — GANTI_NAMA_BRAND" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_PROYEK"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-masterplan-district.jpg" />
```
- **Boleh diubah:** Seluruh teks SEO dan domain final.
- **Tidak boleh diubah:** Nama tag & atribut SEO.
- **Pemeriksaan:** Perbarui pula `window.TITIK_PROJECTS` di `assets/js/translations.js` untuk angka progres asli.

#### E2. Heading `<h1>` & `alt` Foto Konsep
- **Lokasi:** `Titik_Huni_WEBSITE/pages/proyek-kawasan.html`
- **Kata kunci pencarian (Ctrl+F):** `proyek.title`
- **Kode saat ini:**
```html
            <h1 data-i18n="proyek.title">Rancangan lingkungan berdensitas rendah yang tumbuh bersama alam.</h1>
```
- **Kode pengganti:**
```html
            <h1 data-i18n="proyek.title">GANTI_JUDUL_H1_PROYEK_KAWASAN</h1>
```
- **Boleh diubah:** Teks di antara `<h1>` (sinkronkan di `translations.js`).
- **Tidak boleh diubah:** `data-i18n="proyek.title"`.
- **Pemeriksaan:** Cek tampilan ID dan EN di desktop serta mobile.

---

### F. `pages/tipe-unit-denah.html`

#### F1. Title, Meta Description, Robots, Canonical, OG & Twitter
- **Lokasi:** `Titik_Huni_WEBSITE/pages/tipe-unit-denah.html`
- **Kata kunci pencarian (Ctrl+F):** `Tipe Unit &amp; Denah Arsitektural`
- **Kode saat ini:**
```html
    <title>Tipe Unit &amp; Denah Arsitektural — Titik Huni</title>
    <meta
      name="description"
      content="Bandingkan tipe unit Tipe 120, Tipe 185, Tipe 240, dan Suite 92 lengkap dengan skema denah ilustratif dan tabel spesifikasi."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.titikhuni.example/pages/tipe-unit-denah.html" />
    <meta property="og:site_name" content="Titik Huni" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Tipe Unit &amp; Denah Arsitektural — Titik Huni" />
    <meta
      property="og:description"
      content="Pilihan tipe unit, skema denah SVG ilustratif, spesifikasi luas tanah dan bangunan, serta tabel perbandingan Titik Huni."
    />
    <meta property="og:url" content="https://www.titikhuni.example/pages/tipe-unit-denah.html" />
    <meta property="og:image" content="https://www.titikhuni.example/assets/images/06-kitchen-limestone.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tipe Unit &amp; Denah — Titik Huni" />
    <meta
      name="twitter:description"
      content="Pilihan tipe unit, skema denah SVG ilustratif, spesifikasi luas tanah dan bangunan, serta tabel perbandingan Titik Huni."
    />
    <meta name="twitter:image" content="https://www.titikhuni.example/assets/images/06-kitchen-limestone.jpg" />
```
- **Kode pengganti:**
```html
    <title>GANTI_JUDUL_TIPE_UNIT_DENAH — GANTI_NAMA_BRAND</title>
    <meta
      name="description"
      content="GANTI_DESKRIPSI_TIPE_UNIT_DAN_DENAH_ANDA"
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit-denah.html" />
    <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="GANTI_JUDUL_TIPE_UNIT_DENAH — GANTI_NAMA_BRAND" />
    <meta
      property="og:description"
      content="GANTI_DESKRIPSI_SHARING_TIPE_UNIT"
    />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit-denah.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kitchen-limestone.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_JUDUL_TIPE_UNIT_DENAH — GANTI_NAMA_BRAND" />
    <meta
      name="twitter:description"
      content="GANTI_DESKRIPSI_SHARING_TIPE_UNIT"
    />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kitchen-limestone.jpg" />
```
- **Boleh diubah:** Teks judul, deskripsi, dan domain final.
- **Tidak boleh diubah:** Nama tag, atribut, dan struktur URL `/pages/tipe-unit-denah.html`.
- **Pemeriksaan:** Uji tab switcher (`Tipe 120`, `Tipe 185`, `Tipe 240`, `Suite 92`) serta tabel perbandingan pada layar HP.

#### F2. Heading `<h1>`
- **Lokasi:** `Titik_Huni_WEBSITE/pages/tipe-unit-denah.html`
- **Kata kunci pencarian (Ctrl+F):** `tipe.title`
- **Kode saat ini:**
```html
            <h1 data-i18n="tipe.title">Perbandingan tata ruang dan skema denah ilustratif.</h1>
```
- **Kode pengganti:**
```html
            <h1 data-i18n="tipe.title">GANTI_JUDUL_H1_TIPE_UNIT</h1>
```
- **Boleh diubah:** Teks di antara `<h1>` (sinkronkan dengan `tipe.title` di `assets/js/translations.js`).
- **Tidak boleh diubah:** Atribut `data-i18n`.
- **Pemeriksaan:** Pastikan denah SVG dan angka luas tanah/bangunan terbaca jelas.

---

## 3. File Data Utama (`assets/js/translations.js`)

Untuk mengganti **nomor WhatsApp, email, alamat, listing, harga, legalitas, dan teks ID/EN**, cukup edit `assets/js/translations.js`:
1. `window.TITIK_CONFIG` — `whatsappNumber`, `phoneDisplay`, `email`, `address`, `officeHours`, `domainPlaceholder`.
2. `window.TITIK_PROPERTIES` — 6 data listing (ubah `priceId`, `priceEn`, `landArea`, `buildingArea`, `bedrooms`, `bathrooms`, `certificate`, `status`, `alt`, `description`, `specsList`).
3. `window.TITIK_PROJECTS` — 3 proyek kawasan dan persentase `progress`.
4. `window.TITIK_UNITS` — 4 tipe unit, dimensi, harga indikatif, dan label ruang untuk denah SVG.
5. `window.TITIK_TRANSLATIONS.id` dan `.en` — pastikan setiap key yang diubah memiliki pasangan pada kedua bahasa.
