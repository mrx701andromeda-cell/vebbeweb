# Panduan Penggantian Konten, Gambar, Kontak & SEO — Tara Maheswari (D058)

Dokumen ini memandu penggantian seluruh data demo pada paket situs statis **Tara Maheswari** (`TARA_MAHESWARI_WEBSITE/`). Seluruh nama file, folder, kata kunci pencarian (`Ctrl+F`), dan potongan kode asli di bawah disalin **apa adanya** dari file akhir dalam paket.

## 1. Status Konfigurasi & Data Demo Saat Ini

| Komponen | Nilai Demo Saat Ini | Lokasi Utama | Status |
| :--- | :--- | :--- | :--- |
| Nama / Brand | `Tara Maheswari` | Semua HTML, `translations.js` | Data demo (ganti sesuai pemilik) |
| Nomor WhatsApp | `6281394005812` (`+62 813-9400-5812`) | `assets/js/translations.js` + tautan fallback HTML | Data demo |
| Email | `halo@taramaheswari-demo.id` | `assets/js/translations.js`, footer 8 HTML, `pages/pendidikan.html`, JSON-LD | Data demo |
| Alamat Studio | `Jl. Progo No. 22, Citarum, Bandung 40115` | `translations.js`, footer 8 HTML, `pages/pendidikan.html`, JSON-LD | Data demo |
| Jam Kerja | `Senin – Jumat, 09.00 – 17.30 WIB` | `translations.js`, footer 8 HTML, `pages/pendidikan.html` | Data demo |
| Domain Placeholder | `https://GANTI-DOMAIN-FINAL.com` | 8 HTML (`canonical`, `og:url`, `og:image`, `twitter:image`), `index.html` JSON-LD, `sitemap.xml`, `robots.txt` | **Wajib diganti sebelum rilis** |
| Media Sosial | `instagram.com/taramaheswari.demo`, `linkedin.com/in/taramaheswari-demo`, `behance.net/taramaheswari-demo` | Footer 8 HTML, `index.html` JSON-LD | Data demo |
| Formulir & Studi Kasus | `#projectInquiryForm`, `#contactForm`, 6 proyek `TARA_PROJECTS` | `pages/detail-studi-kasus.html`, `pages/pendidikan.html`, `assets/js/translations.js` | Validasi frontend → draf WhatsApp (tanpa database) |
| Bahasa (ID / EN) | `localStorage` key `tara_lang` (default `id`) | `assets/js/translations.js`, `assets/js/main.js` | Aktif di sisi klien (bukan URL `/id/` & `/en/` terpisah) |

---

## 2. Mengganti Identitas, Kontak & Data Proyek di JavaScript

- **File:** `TARA_MAHESWARI_WEBSITE/assets/js/translations.js`
- **Ctrl+F:** `window.TARA_CONFIG`

**Potongan kode asli:**
```js
window.TARA_CONFIG = {
  brandName: "Tara Maheswari",
  whatsappNumber: "6281394005812", // GANTI dengan nomor WA internasional tanpa + / spasi
  emailDemo: "halo@taramaheswari-demo.id",
  phoneDisplay: "+62 813-9400-5812",
  defaultLang: "id",
  storageKey: "tara_lang"
};
```

**Yang boleh diubah:** nilai teks di dalam tanda kutip (gunakan format internasional tanpa `+`, spasi, atau tanda hubung pada `whatsappNumber`, contoh `6281234567890`).  
**Yang tidak boleh diubah:** nama variabel `window.TARA_CONFIG`, nama properti (`brandName`, `whatsappNumber`, `defaultLang`, `storageKey`).

> Catatan penting: tautan WhatsApp fallback di HTML (seperti `href="https://wa.me/6281394005812"`) serta alamat email/teks telepon di footer 8 file HTML dan `pages/pendidikan.html` juga perlu diganti menggunakan Find & Replace lintas folder agar konsisten saat JavaScript belum berjalan.

### Mengganti 6 Studi Kasus Portofolio
- **File:** `TARA_MAHESWARI_WEBSITE/assets/js/translations.js`
- **Ctrl+F:** `window.TARA_PROJECTS`
- **Kunci proyek yang tersedia:** `aeterna`, `monograf`, `kiln`, `webstudio`, `atelier`, `editorialweb`.
- **Yang boleh diubah:** `year`, `image`, `gallery`, `catLabel`, `title`, `client`, `role`, `tools`, `summary`, `bg`, `challenge`, `approach`, `process`, dan `results` (isi versi `id` dan `en` secara seimbang).
- **Yang tidak boleh diubah:** struktur objek dan nama kunci (`aeterna`, `monograf`, `kiln`, `webstudio`, `atelier`, `editorialweb`) kecuali Anda ikut memperbarui atribut `data-proj-switch="..."` pada `pages/detail-studi-kasus.html`.

### Mengganti Teks Bilingual UI (ID & EN)
- **File:** `TARA_MAHESWARI_WEBSITE/assets/js/translations.js`
- **Ctrl+F:** `window.TARA_I18N`
- Ubah teks pada blok `id: { ... }` dan pasangan kunci yang sama pada blok `en: { ... }`. Jangan menghapus kunci atau mengubah tanda kutip JSON/JS tanpa memeriksa sintaks.

---

## 3. Daftar Lengkap & Penggantian 12 Foto WebP

Paket ini tepat berisi **12 file foto lokal WebP** di `TARA_MAHESWARI_WEBSITE/assets/images/`. Untuk mengganti foto tanpa mengedit HTML/JS, cukup timpa file dengan **nama file yang sama persis** dan format `.webp`.

| No | Nama File | Dipakai Utama Untuk | Rekomendasi Rasio |
| :--- | :--- | :--- | :--- |
| 01 | `01-hero-tara-studio.webp` | Hero `index.html`, `og:image` beranda, galeri #1, JSON-LD | `4:3` / `16:9` (fokus wajah bagian atas) |
| 02 | `02-proyek-identitas-kriya.webp` | Proyek `aeterna`, `pages/layanan.html`, `og:image` layanan, galeri #2 | `4:3` |
| 03 | `03-proyek-buku-monograf.webp` | Proyek `monograf`, `pages/layanan.html`, `og:image` portofolio, galeri #3 | `4:3` |
| 04 | `04-proyek-web-arsitektur.webp` | Proyek `webstudio`, `pages/layanan.html`, galeri #4 | `16:9` / `4:3` |
| 05 | `05-proyek-ruang-galeri.webp` | Proyek `kiln`, `og:image` pendidikan, galeri #5 | `16:9` / `4:3` |
| 06 | `06-proses-kurasi-desain.webp` | Proyek `atelier`, `pages/keahlian.html`, `og:image` keahlian, galeri #6 | `4:3` |
| 07 | `07-detail-tipografi-kertas.webp` | Sub-galeri `aeterna`, `og:image` studi kasus, galeri #7 | `4:3` |
| 08 | `08-detail-jilid-editorial.webp` | Sub-galeri `monograf`, galeri #8 | `4:3` |
| 09 | `09-detail-sketsa-konsep.webp` | Sub-galeri `atelier`, galeri #9 | `4:3` |
| 10 | `10-detail-meja-studio.webp` | `pages/pengalaman.html`, `og:image` pengalaman, sub-galeri `webstudio`, galeri #10 | `4:3` |
| 11 | `11-detail-material-ruang.webp` | Sub-galeri `kiln`, galeri #11 | `4:3` |
| 12 | `12-detail-ekspresi-kreatif.webp` | `pages/tentang.html`, `og:image` tentang, proyek `editorialweb`, galeri #12 | `4:3` |

Jangan menambah file ke-13 di luar kuota atau menghapus salah satu dari 12 file di atas karena seluruhnya direferensikan di galeri `index.html`.

---

## 4. Mengganti Peta Google Maps & Tombol Arah Studio

- **Lokasi & File:** `TARA_MAHESWARI_WEBSITE/pages/pendidikan.html`
- **Ctrl+F:** `maps?q=Jl.+Progo`

**Potongan kode asli:**
```html
            <div class="map-box">
              <iframe title="Peta Lokasi Studio Tara Maheswari Bandung (Demo)" src="https://www.google.com/maps?q=Jl.+Progo+No.+22+Citarum+Bandung&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
            </div>
            <div>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=Jl.+Progo+No.+22+Citarum+Bandung" target="_blank" rel="noopener noreferrer" class="btn-tara btn-outline-ink btn-tara-sm">
                <span data-i18n="con.mapBtn">Buka Google Maps</span><span class="arr" aria-hidden="true">↗</span>
              </a>
            </div>
```

**Posisi pemasangan:** ganti langsung nilai `title`, `src` pada `<iframe>`, dan `href` pada tautan `<a>` di blok yang sama.  
**Boleh diubah:** teks query alamat atau tautan embed Google Maps resmi lokasi Anda (gunakan `&amp;` di dalam atribut HTML).  
**Tidak boleh diubah:** `class="map-box"`, `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, `data-i18n="con.mapBtn"`.  
**Pemeriksaan:** buka `pages/pendidikan.html#kontak`, pastikan peta termuat ke titik baru dan tombol membuka tab Google Maps yang tepat.

---

## 5. Mengganti Tautan Media Sosial Footer

- **Lokasi & File:** seluruh 8 file HTML (`index.html` dan 7 file di `pages/`).
- **Ctrl+F:** `taramaheswari.demo`

**Potongan kode asli:**
```html
        <div style="display:flex;gap:1.15rem;">
          <a href="https://instagram.com/taramaheswari.demo" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://linkedin.com/in/taramaheswari-demo" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://behance.net/taramaheswari-demo" target="_blank" rel="noopener noreferrer">Behance</a>
        </div>
```

Ganti ketiga URL `href` di seluruh 8 file HTML serta array `"sameAs"` pada JSON-LD di `index.html`.

---

## 6. Mengganti Favicon & Ornamen Merek

- **Favicon:** `TARA_MAHESWARI_WEBSITE/favicon.svg` (monogram melingkar `TM` warna gading di atas hitam tinta dengan garis kuningan tua). Ganti isi file dengan SVG ikon Anda dengan tetap memakai nama `favicon.svg`.
- **Ornamen Kurva:** `TARA_MAHESWARI_WEBSITE/assets/icons/tara-mark.svg` (garis pemisah melengkung kuningan di atas blok CTA `index.html`).

---

## 7. Panduan Penggantian SEO Lengkap per File (Wajib Verbatim)

> Gunakan contoh domain pengganti **`https://domainresmianda.com`** di bawah sebagai ilustrasi. Pastikan **tanpa** garis miring ganda saat menyusun URL.

### 7A-1. Beranda — `TARA_MAHESWARI_WEBSITE/index.html`
- **Ctrl+F:** `<title>Tara Maheswari`

**KODE SAAT INI:**
```html
  <title>Tara Maheswari — Desainer Identitas &amp; Pengarah Seni Independen</title>
  <meta name="description" content="Portofolio pribadi Tara Maheswari: perancangan identitas merek taktil, buku editorial, pengarahan seni, dan antarmuka web berbasis di Bandung." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />

  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tara Maheswari — Desainer Identitas & Pengarah Seni Independen" />
  <meta property="og:description" content="Portofolio pribadi Tara Maheswari: perancangan identitas merek taktil, buku editorial, pengarahan seni, dan antarmuka web berbasis di Bandung." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-tara-studio.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tara Maheswari — Desainer Identitas & Pengarah Seni Independen" />
  <meta name="twitter:description" content="Portofolio pribadi Tara Maheswari: perancangan identitas merek taktil, buku editorial, pengarahan seni, dan antarmuka web berbasis di Bandung." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-tara-studio.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–25 pada `index.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Nama Resmi Anda — Profesi &amp; Spesialisasi Utama</title>
  <meta name="description" content="Portofolio resmi Nama Resmi Anda: layanan desain identitas, editorial, pengarahan seni, dan web berbasis di kota Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />

  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Nama Resmi Anda — Profesi &amp; Spesialisasi Utama" />
  <meta property="og:description" content="Portofolio resmi Nama Resmi Anda: layanan desain identitas, editorial, pengarahan seni, dan web berbasis di kota Anda." />
  <meta property="og:url" content="https://domainresmianda.com/" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/01-hero-tara-studio.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nama Resmi Anda — Profesi &amp; Spesialisasi Utama" />
  <meta name="twitter:description" content="Portofolio resmi Nama Resmi Anda: layanan desain identitas, editorial, pengarahan seni, dan web berbasis di kota Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/01-hero-tara-studio.webp" />
```

**Boleh diubah:** isi `<title>`, atribut `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://GANTI-DOMAIN-FINAL.com`.  
**Tidak boleh diubah:** nama atribut `property`/`name`/`rel`, nilai `summary_large_image`, path `favicon.svg`, dan path `/assets/images/01-hero-tara-studio.webp`.  
**Pemeriksaan:** buka `index.html`, periksa judul tab browser, dan setelah rilis uji pratinjau tautan di alat Open Graph/WhatsApp debugger.

---

### 7A-2. Tentang Saya — `TARA_MAHESWARI_WEBSITE/pages/tentang.html`
- **Ctrl+F:** `<title>Tentang Saya`

**KODE SAAT INI:**
```html
  <title>Tentang Saya — Tara Maheswari</title>
  <meta name="description" content="Biografi profesional, perjalanan berkarya, nilai desain, dan fokus keahlian Tara Maheswari." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Saya — Tara Maheswari" />
  <meta property="og:description" content="Biografi profesional, perjalanan berkarya, nilai desain, dan fokus keahlian Tara Maheswari." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/12-detail-ekspresi-kreatif.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Saya — Tara Maheswari" />
  <meta name="twitter:description" content="Biografi profesional, perjalanan berkarya, nilai desain, dan fokus keahlian Tara Maheswari." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/12-detail-ekspresi-kreatif.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/tentang.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Tentang Saya — Nama Resmi Anda</title>
  <meta name="description" content="Biografi profesional, perjalanan karier, nilai kerja, dan pendekatan desain Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/tentang.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Saya — Nama Resmi Anda" />
  <meta property="og:description" content="Biografi profesional, perjalanan karier, nilai kerja, dan pendekatan desain Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/tentang.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/12-detail-ekspresi-kreatif.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Saya — Nama Resmi Anda" />
  <meta name="twitter:description" content="Biografi profesional, perjalanan karier, nilai kerja, dan pendekatan desain Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/12-detail-ekspresi-kreatif.webp" />
```

**Boleh diubah:** teks judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, struktur tag meta, dan nama path `/pages/tentang.html`.  
**Pemeriksaan:** pastikan tab browser menampilkan nama baru dan `canonical` mengarah ke URL produksi yang benar.

---

### 7A-3. Keahlian & Kompetensi — `TARA_MAHESWARI_WEBSITE/pages/keahlian.html`
- **Ctrl+F:** `<title>Keahlian &amp; Kompetensi`

**KODE SAAT INI:**
```html
  <title>Keahlian &amp; Kompetensi — Tara Maheswari</title>
  <meta name="description" content="Daftar keahlian utama, perangkat kerja, spesialisasi editorial, dan bidang layanan profesional Tara Maheswari." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/keahlian.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Keahlian &amp; Kompetensi — Tara Maheswari" />
  <meta property="og:description" content="Daftar keahlian utama, perangkat kerja, spesialisasi editorial, dan bidang layanan profesional Tara Maheswari." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/keahlian.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/06-proses-kurasi-desain.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — Tara Maheswari" />
  <meta name="twitter:description" content="Daftar keahlian utama, perangkat kerja, spesialisasi editorial, dan bidang layanan profesional Tara Maheswari." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/06-proses-kurasi-desain.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/keahlian.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Keahlian &amp; Kompetensi — Nama Resmi Anda</title>
  <meta name="description" content="Keahlian utama, perangkat kerja, spesialisasi, dan sektor industri yang ditangani oleh Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/keahlian.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Keahlian &amp; Kompetensi — Nama Resmi Anda" />
  <meta property="og:description" content="Keahlian utama, perangkat kerja, spesialisasi, dan sektor industri yang ditangani oleh Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/keahlian.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/06-proses-kurasi-desain.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — Nama Resmi Anda" />
  <meta name="twitter:description" content="Keahlian utama, perangkat kerja, spesialisasi, dan sektor industri yang ditangani oleh Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/06-proses-kurasi-desain.webp" />
```

**Boleh diubah:** teks judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, entity `&amp;` yang valid, dan path `/pages/keahlian.html`.  
**Pemeriksaan:** buka halaman, cek sumber halaman (`Ctrl+U`) untuk memastikan `canonical` dan `og:image` sudah memakai domain baru.

---

### 7A-4. Layanan Profesional — `TARA_MAHESWARI_WEBSITE/pages/layanan.html`
- **Ctrl+F:** `<title>Layanan Profesional`

**KODE SAAT INI:**
```html
  <title>Layanan Profesional — Tara Maheswari</title>
  <meta name="description" content="Layanan identitas brand, desain editorial, pengarahan seni, dan desain web lengkap dengan ruang lingkup dan estimasi demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/layanan.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Layanan Profesional — Tara Maheswari" />
  <meta property="og:description" content="Layanan identitas brand, desain editorial, pengarahan seni, dan desain web lengkap dengan ruang lingkup dan estimasi demo." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/layanan.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/02-proyek-identitas-kriya.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Profesional — Tara Maheswari" />
  <meta name="twitter:description" content="Layanan identitas brand, desain editorial, pengarahan seni, dan desain web lengkap dengan ruang lingkup dan estimasi demo." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/02-proyek-identitas-kriya.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/layanan.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Layanan Profesional — Nama Resmi Anda</title>
  <meta name="description" content="Daftar layanan, ruang lingkup kerja, dan estimasi jadwal kolaborasi bersama Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/layanan.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Layanan Profesional — Nama Resmi Anda" />
  <meta property="og:description" content="Daftar layanan, ruang lingkup kerja, dan estimasi jadwal kolaborasi bersama Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/layanan.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/02-proyek-identitas-kriya.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Profesional — Nama Resmi Anda" />
  <meta name="twitter:description" content="Daftar layanan, ruang lingkup kerja, dan estimasi jadwal kolaborasi bersama Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/02-proyek-identitas-kriya.webp" />
```

**Boleh diubah:** judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, struktur meta, dan path `/pages/layanan.html`.  
**Pemeriksaan:** pastikan deskripsi baru juga disinkronkan pada kunci `meta.services.*` di `assets/js/translations.js`.

---

### 7A-5. Portofolio Proyek — `TARA_MAHESWARI_WEBSITE/pages/portofolio.html`
- **Ctrl+F:** `<title>Portofolio Proyek`

**KODE SAAT INI:**
```html
  <title>Portofolio Proyek — Tara Maheswari</title>
  <meta name="description" content="Kumpulan proyek terpilih bidang identitas merek, editorial, pengarahan seni, serta desain antarmuka web." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/portofolio.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Portofolio Proyek — Tara Maheswari" />
  <meta property="og:description" content="Kumpulan proyek terpilih bidang identitas merek, editorial, pengarahan seni, serta desain antarmuka web." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/portofolio.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/03-proyek-buku-monograf.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio Proyek — Tara Maheswari" />
  <meta name="twitter:description" content="Kumpulan proyek terpilih bidang identitas merek, editorial, pengarahan seni, serta desain antarmuka web." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/03-proyek-buku-monograf.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/portofolio.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Portofolio Proyek — Nama Resmi Anda</title>
  <meta name="description" content="Arsip proyek pilihan Nama Resmi Anda di bidang identitas merek, publikasi cetak, pengarahan seni, dan antarmuka digital." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/portofolio.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Portofolio Proyek — Nama Resmi Anda" />
  <meta property="og:description" content="Arsip proyek pilihan Nama Resmi Anda di bidang identitas merek, publikasi cetak, pengarahan seni, dan antarmuka digital." />
  <meta property="og:url" content="https://domainresmianda.com/pages/portofolio.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/03-proyek-buku-monograf.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio Proyek — Nama Resmi Anda" />
  <meta name="twitter:description" content="Arsip proyek pilihan Nama Resmi Anda di bidang identitas merek, publikasi cetak, pengarahan seni, dan antarmuka digital." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/03-proyek-buku-monograf.webp" />
```

**Boleh diubah:** judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, `og:image`, dan path `/pages/portofolio.html`.  
**Pemeriksaan:** uji tombol filter kategori setelah penggantian dan cek tab browser.

---

### 7A-6. Detail Studi Kasus — `TARA_MAHESWARI_WEBSITE/pages/detail-studi-kasus.html`
- **Ctrl+F:** `<title>Detail Studi Kasus`

**KODE SAAT INI:**
```html
  <title>Detail Studi Kasus — Tara Maheswari</title>
  <meta name="description" content="Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih dari portofolio Tara Maheswari." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-studi-kasus.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Studi Kasus — Tara Maheswari" />
  <meta property="og:description" content="Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih dari portofolio Tara Maheswari." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-studi-kasus.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/07-detail-tipografi-kertas.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Studi Kasus — Tara Maheswari" />
  <meta name="twitter:description" content="Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih dari portofolio Tara Maheswari." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/07-detail-tipografi-kertas.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/detail-studi-kasus.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Detail Studi Kasus — Nama Resmi Anda</title>
  <meta name="description" content="Pembahasan latar belakang, tantangan, proses pengerjaan, dan hasil proyek pilihan Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/detail-studi-kasus.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Studi Kasus — Nama Resmi Anda" />
  <meta property="og:description" content="Pembahasan latar belakang, tantangan, proses pengerjaan, dan hasil proyek pilihan Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/detail-studi-kasus.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/07-detail-tipografi-kertas.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Studi Kasus — Nama Resmi Anda" />
  <meta name="twitter:description" content="Pembahasan latar belakang, tantangan, proses pengerjaan, dan hasil proyek pilihan Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/07-detail-tipografi-kertas.webp" />
```

**Boleh diubah:** judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, `og:image`, dan path `/pages/detail-studi-kasus.html`.  
**Pemeriksaan:** buka `?project=monograf` untuk memastikan switcher proyek tetap bekerja.

---

### 7A-7. Pengalaman Kerja — `TARA_MAHESWARI_WEBSITE/pages/pengalaman.html`
- **Ctrl+F:** `<title>Pengalaman Kerja`

**KODE SAAT INI:**
```html
  <title>Pengalaman Kerja — Tara Maheswari</title>
  <meta name="description" content="Riwayat karier, peran kepemimpinan kreatif, tanggung jawab utama, dan periode kerja Tara Maheswari." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pengalaman Kerja — Tara Maheswari" />
  <meta property="og:description" content="Riwayat karier, peran kepemimpinan kreatif, tanggung jawab utama, dan periode kerja Tara Maheswari." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/10-detail-meja-studio.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman Kerja — Tara Maheswari" />
  <meta name="twitter:description" content="Riwayat karier, peran kepemimpinan kreatif, tanggung jawab utama, dan periode kerja Tara Maheswari." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/10-detail-meja-studio.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/pengalaman.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Pengalaman Kerja — Nama Resmi Anda</title>
  <meta name="description" content="Riwayat karier, peran profesional, tanggung jawab utama, dan periode kerja Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/pengalaman.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pengalaman Kerja — Nama Resmi Anda" />
  <meta property="og:description" content="Riwayat karier, peran profesional, tanggung jawab utama, dan periode kerja Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/pengalaman.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/10-detail-meja-studio.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman Kerja — Nama Resmi Anda" />
  <meta name="twitter:description" content="Riwayat karier, peran profesional, tanggung jawab utama, dan periode kerja Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/10-detail-meja-studio.webp" />
```

**Boleh diubah:** judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg` dan path `/pages/pengalaman.html`.  
**Pemeriksaan:** sinkronkan pula `meta.experience.*` di `assets/js/translations.js`.

---

### 7A-8. Pendidikan, Sertifikasi & Kontak — `TARA_MAHESWARI_WEBSITE/pages/pendidikan.html`
- **Ctrl+F:** `<title>Pendidikan, Sertifikasi`

**KODE SAAT INI:**
```html
  <title>Pendidikan, Sertifikasi &amp; Kontak — Tara Maheswari</title>
  <meta name="description" content="Latar belakang pendidikan, pelatihan, sertifikasi contoh, peta studio Bandung, dan informasi kontak kolaborasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pendidikan.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pendidikan, Sertifikasi &amp; Kontak — Tara Maheswari" />
  <meta property="og:description" content="Latar belakang pendidikan, pelatihan, sertifikasi contoh, peta studio Bandung, dan informasi kontak kolaborasi." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/pendidikan.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/05-proyek-ruang-galeri.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pendidikan, Sertifikasi &amp; Kontak — Tara Maheswari" />
  <meta name="twitter:description" content="Latar belakang pendidikan, pelatihan, sertifikasi contoh, peta studio Bandung, dan informasi kontak kolaborasi." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/05-proyek-ruang-galeri.webp" />
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 6–23 pada `pages/pendidikan.html`.

**KODE PENGGANTI (contoh):**
```html
  <title>Pendidikan, Sertifikasi &amp; Kontak — Nama Resmi Anda</title>
  <meta name="description" content="Latar belakang pendidikan, pelatihan, sertifikasi resmi, peta studio, dan kontak kolaborasi Nama Resmi Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/pendidikan.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pendidikan, Sertifikasi &amp; Kontak — Nama Resmi Anda" />
  <meta property="og:description" content="Latar belakang pendidikan, pelatihan, sertifikasi resmi, peta studio, dan kontak kolaborasi Nama Resmi Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/pendidikan.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/05-proyek-ruang-galeri.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pendidikan, Sertifikasi &amp; Kontak — Nama Resmi Anda" />
  <meta name="twitter:description" content="Latar belakang pendidikan, pelatihan, sertifikasi resmi, peta studio, dan kontak kolaborasi Nama Resmi Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/05-proyek-ruang-galeri.webp" />
```

**Boleh diubah:** judul/deskripsi dan domain. **Tidak boleh diubah:** `../favicon.svg`, entity `&amp;`, dan path `/pages/pendidikan.html`.  
**Pemeriksaan:** buka `pages/pendidikan.html#kontak`, cek judul tab dan validasi peta serta form.

---

### 7B. Structured Data `Person` (JSON-LD) — `TARA_MAHESWARI_WEBSITE/index.html`
- **Ctrl+F:** `"@type": "Person"`

**KODE SAAT INI:**
```html
  <!-- Structured Data (JSON-LD Person — data demo) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Tara Maheswari",
    "jobTitle": "Independent Brand Designer & Art Director",
    "description": "Desainer identitas merek taktil, perancang buku editorial, pengarah seni, dan desainer pengalaman web berbasis di Bandung.",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-tara-studio.webp",
    "email": "mailto:halo@taramaheswari-demo.id",
    "telephone": "+62-813-9400-5812",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Progo No. 22, Citarum",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40115",
      "addressCountry": "ID"
    },
    "sameAs": [
      "https://instagram.com/taramaheswari.demo",
      "https://linkedin.com/in/taramaheswari-demo",
      "https://behance.net/taramaheswari-demo"
    ]
  }
  </script>
```

**Posisi pemasangan:** ganti tepat di dalam `<head>` baris 33–59 pada `index.html`.  
**Boleh diubah:** nilai string (`name`, `jobTitle`, `description`, `url`, `image`, `email`, `telephone`, `address`, `sameAs`).  
**Tidak boleh diubah:** tanda koma JSON (jangan ada trailing comma di item terakhir), `@context`, dan `@type`.  
**Pemeriksaan:** validasi isi JSON di Rich Results Test / validator Schema.org setelah rilis.

---

### 7C. Daftar Lengkap `<h1>` (1 per Halaman) & Contoh `alt` Gambar Hero

| File | Penanda `Ctrl+F` | Tag `<h1>` Asli |
| :--- | :--- | :--- |
| `index.html` | `class="display-hero"` | `<h1 class="display-hero"><span data-i18n="home.hero.titlePrefix">Merancang karya yang</span> <em data-i18n="home.hero.titleEm">tenang, taktil,</em> <span data-i18n="home.hero.titleSuffix">dan bertahan lama.</span></h1>` |
| `pages/tentang.html` | `data-i18n="about.title"` | `<h1 class="page-title" data-i18n="about.title">Desain yang baik bekerja seperti percakapan tenang — jernih, jujur, dan berbekas.</h1>` |
| `pages/keahlian.html` | `data-i18n="skills.title"` | `<h1 class="page-title" data-i18n="skills.title">Kombinasi kepekaan cetak, tipografi, dan antarmuka digital.</h1>` |
| `pages/layanan.html` | `data-i18n="svc.title"` | `<h1 class="page-title" data-i18n="svc.title">Pendampingan desain menyeluruh dari konsep hingga siap terbit.</h1>` |
| `pages/portofolio.html` | `data-i18n="port.title"` | `<h1 class="page-title" data-i18n="port.title">Arsip karya lintas identitas merek, buku cetak, dan web.</h1>` |
| `pages/detail-studi-kasus.html` | `data-i18n="cs.title"` | `<h1 class="page-title" data-i18n="cs.title">Menelusuri latar belakang, proses, dan hasil tiap karya.</h1>` |
| `pages/pengalaman.html` | `data-i18n="exp.title"` | `<h1 class="page-title" data-i18n="exp.title">Sembilan tahun merancang bagi studio, penerbit, dan ruang budaya.</h1>` |
| `pages/pendidikan.html` | `data-i18n="edu.title"` | `<h1 class="page-title" data-i18n="edu.title">Fondasi keilmuan, pelatihan, serta kontak studio.</h1>` |

**Contoh penggantian `alt` gambar hero (`index.html`, Ctrl+F `01-hero-tara-studio.webp`):**
```html
<img src="assets/images/01-hero-tara-studio.webp" alt="Tara Maheswari di Studio Bandung" data-i18n-alt="gal.01" width="1200" height="896" fetchpriority="high" />
```
Jika mengganti deskripsi `alt`, ubah juga kunci `"gal.01"` di `assets/js/translations.js` (versi `id` dan `en`) karena JavaScript menyinkronkan atribut `alt` otomatis saat bahasa dimuat.

---

### 7D. Sinkronisasi Metadata Dinamis Bilingual — `TARA_MAHESWARI_WEBSITE/assets/js/translations.js`
- **Ctrl+F:** `// Meta SEO`

Saat pengunjung menekan tombol **ID / EN**, `main.js` otomatis memperbarui `document.title` dan `<meta name="description">` berdasarkan kunci `meta.<page>.*`. Jadi selain mengubah `<head>` HTML, ubah pula blok berikut pada bagian `id` dan `en` di `assets/js/translations.js`:

```js
    // Meta SEO
    "meta.home.title": "Tara Maheswari — Desainer Identitas & Pengarah Seni Independen",
    "meta.home.desc": "Portofolio pribadi Tara Maheswari: perancangan identitas merek taktil, buku editorial, pengarahan seni, dan antarmuka web berbasis di Bandung.",
    "meta.about.title": "Tentang Saya — Tara Maheswari",
    "meta.about.desc": "Biografi profesional, perjalanan berkarya, nilai desain, dan fokus keahlian Tara Maheswari.",
    "meta.skills.title": "Keahlian & Kompetensi — Tara Maheswari",
    "meta.skills.desc": "Daftar keahlian utama, perangkat kerja, spesialisasi editorial, dan bidang layanan profesional Tara Maheswari.",
    "meta.services.title": "Layanan Profesional — Tara Maheswari",
    "meta.services.desc": "Layanan identitas brand, desain editorial, pengarahan seni, dan desain web lengkap dengan ruang lingkup dan estimasi demo.",
    "meta.portfolio.title": "Portofolio Proyek — Tara Maheswari",
    "meta.portfolio.desc": "Kumpulan proyek terpilih bidang identitas merek, editorial, pengarahan seni, serta desain antarmuka web.",
    "meta.case-study.title": "Detail Studi Kasus — Tara Maheswari",
    "meta.case-study.desc": "Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih dari portofolio Tara Maheswari.",
    "meta.experience.title": "Pengalaman Kerja — Tara Maheswari",
    "meta.experience.desc": "Riwayat karier, peran kepemimpinan kreatif, tanggung jawab utama, dan periode kerja Tara Maheswari.",
    "meta.education.title": "Pendidikan, Sertifikasi & Kontak — Tara Maheswari",
    "meta.education.desc": "Latar belakang pendidikan, pelatihan, sertifikasi contoh, peta studio Bandung, dan informasi kontak kolaborasi.",
```

---

### 7E. Sitemap & Robots — `sitemap.xml` dan `robots.txt`

- **File:** `TARA_MAHESWARI_WEBSITE/sitemap.xml` (Ctrl+F: `GANTI-DOMAIN-FINAL`)

**KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan -->
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/keahlian.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/layanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/portofolio.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/detail-studi-kasus.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/pendidikan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

- **File:** `TARA_MAHESWARI_WEBSITE/robots.txt` (Ctrl+F: `Sitemap:`)

**KODE SAAT INI:**
```txt
# GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan
User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```

Ganti seluruh `https://GANTI-DOMAIN-FINAL.com` dengan domain HTTPS produksi Anda lalu kirim `sitemap.xml` melalui Google Search Console setelah situs tayang.
