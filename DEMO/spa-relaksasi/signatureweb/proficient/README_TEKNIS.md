# README_TEKNIS — Ritme Spa (D096)

## 1. Peta Struktur Folder Aktual
```text
RITME_SPA_WEBSITE/
├── index.html                        # 01. Beranda Spa (+ JSON-LD DaySpa)
├── pages/
│   ├── tentang.html                  # 02. Tentang Spa
│   ├── treatment.html                # 03. Daftar Treatment (filter & tabs)
│   ├── detail-treatment.html         # 04. Detail Treatment (tabs spesifikasi)
│   ├── paket.html                    # 05. Paket Perawatan (filter solo/couple/signature)
│   ├── terapis.html                  # 06. Terapis & Keahlian
│   ├── fasilitas.html                # 07. Fasilitas Spa
│   ├── ritual.html                   # 08. Pengalaman & Ritual
│   ├── harga.html                    # 09. Harga & Add-on, Form Demo, FAQ, Maps (+ JSON-LD DaySpa)
│   └── galeri.html                   # 10. Galeri Spa (14 foto + Lightbox)
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D096 (Sand, Dark Olive, Terracotta)
│   ├── js/
│   │   ├── translations.js           # Konfigurasi demo & kamus bilingual ID/EN lengkap
│   │   └── main.js                   # Interaksi frontend & mesin pengalih bahasa
│   ├── icons/
│   │   └── emblem.svg                # Emblem line-art Ritme Spa
│   └── images/
│       ├── 01-hero-sanctuary.webp
│       ├── 02-lounge-interior.webp
│       ├── 03-treatment-massage.webp
│       ├── 04-treatment-hotstone.webp
│       ├── 05-treatment-facial.webp
│       ├── 06-treatment-deeptissue.webp
│       ├── 07-facility-sauna.webp
│       ├── 08-therapist-hands.webp
│       ├── 09-ritual-oils.webp
│       ├── 10-ritual-drop.webp
│       ├── 11-ritual-herbs.webp
│       ├── 12-ritual-tea.webp
│       ├── 13-amenities-soap.webp
│       └── 14-amenities-ceramic.webp
├── favicon.svg                       # Favicon vektor
├── sitemap.xml                       # Peta situs 10 URL (domain placeholder ritmespa.example)
├── robots.txt                        # Aturan crawler & referensi sitemap
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Inti
- **10 file HTML (`index.html` & `pages/*.html`):** struktur semantik HTML5 lengkap dengan teks default Bahasa Indonesia yang sudah terisi langsung di dalam HTML (untuk SEO dan pembacaan tanpa JS) sekaligus diberi atribut `data-i18n`, `data-i18n-alt`, `data-i18n-placeholder`, dan `data-i18n-aria` untuk pergantian bahasa instan.
- **`assets/css/style.css`:** variabel warna (`:root`), tipografi (`Plus Jakarta Sans` & `IBM Plex Mono`), tata letak sticky header, dropdown, mobile drawer, persistent rail, kartu katalog, tabel harga, slider testimoni, accordion FAQ, form, lightbox, floating WhatsApp, tombol back-to-top, scroll reveal, serta media query responsif (1120px, 980px, 640px) dan `prefers-reduced-motion`.
- **`assets/js/translations.js`:** menyimpan objek `window.RITME_SITE_CONFIG` (nomor WhatsApp demo, email, handle Instagram, domain demo) dan `window.RITME_TRANSLATIONS` berisi pasangan kunci `id` dan `en`.
- **`assets/js/main.js`:** menginisialisasi:
  - `applyLanguage()` (baca/simpan `localStorage` kunci `ritme_spa_lang`, perbarui teks, placeholder, `alt`, `aria-label`, `<html lang>`, `<title>`, meta description, OG tags, serta URL WhatsApp).
  - `initScrollChrome()`, `initMobileDrawer()`, `initDropdowns()`, `initReveal()`.
  - `initFilters()` (mendukung query URL `?cat=massage|body|facial|ritual` di `pages/treatment.html`).
  - `initTabs()` (mendukung query URL `?item=tr01..tr04` di `pages/detail-treatment.html`).
  - `initSliders()`, `initAccordions()`, `initLightbox()`.
  - `initReservationForm()` (validasi sisi klien, menyusun teks ringkasan menggunakan `textContent` aman tanpa injeksi HTML, lalu menyediakan tombol kirim ke `wa.me`).
- **`sitemap.xml` & `robots.txt`:** menggunakan domain demo `https://ritmespa.example` yang wajib diganti ke domain final.

## 3. Teknologi & Dependensi Eksternal
- **Murni statis:** tidak ada Node.js, React, bundler, `package.json`, atau `node_modules` di dalam paket website ini.
- **Google Fonts CDN:** `Plus Jakarta Sans` (400, 500, 600) dan `IBM Plex Mono` (400, 500). Bila ingin berjalan 100% tanpa internet, unduh file `.woff2` ke `assets/fonts/` lalu deklarasikan `@font-face` di `assets/css/style.css`.
- **Google Maps Embed (`<iframe>`):** dimuat di `pages/harga.html` untuk menampilkan lokasi demo Kemang Timur, Jakarta Selatan.

## 4. Cara Menjalankan Lokal
- Buka `index.html` langsung di browser, **atau**
- Jalankan server statis sederhana:
  ```bash
  cd RITME_SPA_WEBSITE
  python3 -m http.server 8000
  ```
  lalu akses `http://localhost:8000/`.
- Alternatif lain: ekstensi **Live Server** pada Visual Studio Code.

## 5. Cara Publikasi (Deploy)
Karena tidak memerlukan proses build, cukup unggah seluruh isi folder `RITME_SPA_WEBSITE/` ke root direktori publik hosting Anda (mis. `public_html/` pada cPanel, atau direktori root Netlify / Cloudflare Pages / Vercel Static / GitHub Pages). Pastikan `index.html`, `pages/`, `assets/`, `sitemap.xml`, `robots.txt`, dan `favicon.svg` berada sejajar di root publik.

## 6. Batasan Teknis yang Diketahui
- Pergantian bahasa ID/EN dilakukan di sisi klien (`translations.js` + `localStorage`) pada URL yang sama; oleh karena itu Google mengindeks satu URL per halaman (bukan dua versi URL terindeks terpisah seperti `/id/` dan `/en/`). Jika pelanggan memerlukan indeks SEO terpisah untuk dua bahasa, arsitektur perlu dikembangkan ke subfolder bahasa terpisah.
- Formulir reservasi bersifat **simulasi frontend**: data tidak disimpan di database dan tidak mengirim email otomatis tanpa integrasi backend/pihak ketiga.
