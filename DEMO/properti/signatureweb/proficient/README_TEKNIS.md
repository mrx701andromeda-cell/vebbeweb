# README TEKNIS — SAGARA PROPERTI (D091)

## 1. Peta Struktur Folder Aktual

```text
SAGARA_PROPERTI_WEBSITE/
├── index.html                        # 01. Beranda Properti
├── pages/
│   ├── profil.html                   # 02. Profil Developer/Agen
│   ├── katalog.html                  # 03. Katalog Properti
│   ├── detail-properti.html          # 04. Detail Properti
│   ├── proyek-kawasan.html           # 05. Proyek & Kawasan
│   ├── tipe-unit.html                # 06. Tipe Unit & Denah
│   ├── fasilitas.html                # 07. Fasilitas & Lingkungan
│   ├── skema-pembelian.html          # 08. Skema Pembelian & Simulator KPR
│   ├── galeri.html                   # 09. Galeri & Visualisasi (Lightbox)
│   └── lokasi-akses.html             # 10. Lokasi, Akses & Formulir Demo
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D091 (variabel warna, grid, responsif)
│   ├── js/
│   │   ├── translations.js           # Konfigurasi kontak, data 6 properti, 14 galeri, kamus ID/EN
│   │   └── main.js                   # Mesin interaksi frontend & logika bilingual
│   ├── images/                       # Tepat 14 aset visual (01–14)
│   │   ├── 01-hero-residensi.jpg
│   │   ├── 02-interior-ruang-tamu.jpg
│   │   ├── 03-fasad-apartemen.jpg
│   │   ├── 04-kavling-tanah-bukit.jpg
│   │   ├── 05-ruang-komersial.jpg
│   │   ├── 06-kolam-clubhouse.jpg
│   │   ├── 07-siteplan-master.svg
│   │   ├── 08-denah-tipe-sagara.svg
│   │   ├── 09-denah-tipe-taraka.svg
│   │   ├── 10-denah-tipe-karsa.svg
│   │   ├── 11-tampak-potongan.svg
│   │   ├── 12-peta-koridor-akses.svg
│   │   ├── 13-palet-material.svg
│   │   └── 14-progres-konstruksi.svg
│   ├── icons/                        # Direktori opsional ikon lokal (ikon UI saat ini inline SVG)
│   └── fonts/                        # Direktori opsional font lokal (saat ini memuat Google Fonts)
├── sitemap.xml                       # Peta situs XML untuk 10 halaman
├── robots.txt                        # Pengaturan crawler mesin pencari
├── favicon.svg                       # Ikon tab browser Sagara Properti
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

---

## 2. Teknologi & Dependensi

- **HTML5 Semantik** dengan landmark (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), skip link, atribut ARIA untuk tab/accordion/drawer/lightbox.
- **CSS3 Modern** (`assets/css/style.css`): CSS Custom Properties, Grid, Flexbox, `aspect-ratio`, `clamp()`, `prefers-reduced-motion`. Tanpa framework CSS eksternal sehingga ukuran ringan dan mudah diedit.
- **JavaScript Vanilla ES5/ES6 kompatibel** (`assets/js/translations.js` dan `assets/js/main.js`): Zero dependency, tanpa proses build/kompilasi.
- **Google Fonts (eksternal CDN):** `Barlow Condensed` (heading), `DM Sans` (body), `IBM Plex Mono` (angka/koordinat). Bila dibuka offline, browser otomatis memakai fallback sans-serif/monospace sistem.
- **Google Maps Embed (eksternal):** dimuat melalui `<iframe>` pada `pages/lokasi-akses.html`.

---

## 3. Cara Kerja Sistem Bilingual (ID / EN)

1. Bahasa awal ditetapkan `'id'` (Bahasa Indonesia).
2. Pilihan pengguna disimpan di `localStorage` dengan kunci `sagara_lang` sehingga terbawa saat berpindah antar 10 halaman HTML maupun ketika di-reload.
3. `applyLanguage(lang)` pada `assets/js/main.js`:
   - Mengubah `<html lang="...">`.
   - Mengubah `<title>` dan `<meta name="description">` secara dinamis di sisi klien sesuai `window.SAGARA_I18N[lang].pageTitles` dan `pageDescs`.
   - Memperbarui seluruh elemen ber-atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, dan `data-i18n-alt`.
   - Merender ulang kartu katalog, halaman detail, slider testimoni, FAQ accordion, galeri 14 aset, tabel perbandingan unit, dan kalkulator KPR.
4. **Catatan SEO Bilingual:** Karena pergantian bahasa berjalan di sisi klien pada URL yang sama, mesin pencari mengindeks teks statis default (Bahasa Indonesia) pada HTML. Jangan mengklaim dua versi bahasa terindeks terpisah tanpa membuat URL terpisah (`/en/...`).

---

## 4. Cara Menjalankan Lokal & Publikasi

### Lokal
- Buka `index.html` langsung di browser, **atau**
- Jalankan server statis sederhana:
  ```bash
  python3 -m http.server 8080
  ```
  lalu akses `http://localhost:8080`.

### Publikasi ke Hosting Statis
Website tidak membutuhkan proses build. Cukup unggah seluruh **isi folder** `SAGARA_PROPERTI_WEBSITE` (pastikan `index.html` berada tepat di root folder publik `public_html` atau root deployment Netlify / Cloudflare Pages / Vercel / GitHub Pages).

---

## 5. Batasan Teknis yang Diketahui

1. Tidak memiliki database, CMS, login admin, sistem booking otomatis, atau payment gateway.
2. Formulir di `pages/lokasi-akses.html` bekerja 100% frontend (validasi + ringkasan konfirmasi + handoff ke WhatsApp).
3. `sitemap.xml`, `robots.txt`, tag canonical, OG URL, dan JSON-LD masih memuat placeholder `https://GANTI_DENGAN_DOMAIN_FINAL/`.
4. 6 file JPG (`01`–`06`) adalah visualisasi render arsitektur demo; 8 file SVG (`07`–`14`) adalah diagram teknis/denah vektor demo.
