# README TEKNIS — Klin Laundry (D071)

Dokumen ini menjelaskan arsitektur teknis aktual dari website statis murni **Klin Laundry**. Tidak ada framework JavaScript, tidak ada proses build/bundler, dan tidak ada `node_modules` yang dibutuhkan untuk menjalankan hasil akhir.

## 1. Peta Struktur Folder Aktual
```text
KLIN_LAUNDRY_WEBSITE/
├── index.html                        # 01. Beranda
├── pages/
│   ├── tentang.html                  # 02. Tentang Kami
│   ├── layanan.html                  # 03. Daftar Layanan
│   ├── detail-perawatan.html         # 04. Detail Perawatan
│   ├── harga.html                    # 05. Daftar Harga & Kalkulator
│   ├── alur-pemesanan.html           # 06. Alur Pemesanan & FAQ
│   ├── pickup-delivery.html          # 07. Pickup & Delivery & Kontak
│   ├── standar-penanganan.html       # 08. Standar & Penanganan
│   ├── paket-langganan.html          # 09. Paket Langganan
│   └── galeri.html                   # 10. Galeri & Fasilitas (Lightbox)
├── assets/
│   ├── css/
│   │   └── style.css                 # Seluruh styling responsif, token D071, animasi
│   ├── js/
│   │   ├── translations.js           # Kamus lengkap bilingual ID & EN
│   │   └── main.js                   # Interaksi DOM, filter, tab, lightbox, estimator, form
│   └── images/
│       ├── 01-hero-atelier.webp
│       ├── 02-mesin-atelier.webp
│       ├── 03-linen-rak-gantung.webp
│       ├── 04-dry-clean-steam.webp
│       ├── 05-detail-blazer-uap.webp
│       ├── 06-deterjen-botanical.webp
│       ├── 07-perawatan-serat.webp
│       ├── 08-pita-label-kemasan.webp
│       ├── 09-perawatan-sepatu.webp
│       ├── 10-detail-suede-kulit.webp
│       ├── 11-pickup-delivery.webp
│       ├── 12-kemasan-eksklusif.webp
│       ├── 13-area-quality-check.webp
│       └── 14-hasil-lipat-presisi.webp
├── favicon.svg                       # Monogram SVG Klin Laundry
├── sitemap.xml                       # Peta situs XML untuk 10 halaman HTML
├── robots.txt                        # Konfigurasi crawler mesin pencari
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Utama
- **File HTML (`index.html`, `pages/*.html`)**: Markup semantik HTML5 lengkap dengan metadata SEO unik per halaman, `<nav>`, `<main>`, `<footer>`, breadcrumb, drawer mobile, serta atribut `data-i18n`, `data-i18n-rich`, `data-i18n-alt`, `data-i18n-placeholder`, dan `data-i18n-aria`.
- **`assets/css/style.css`**: Sistem desain CSS3 dengan CSS Custom Properties (`:root`) untuk warna D071 (`--plum`, `--rose`, `--charcoal`, `--paper`), tipografi, layout responsif CSS Grid/Flexbox, drawer seluler, tabel tarif, accordion, slider testimoni, modal Lightbox, dan `@media (prefers-reduced-motion)`.
- **`assets/js/translations.js`**: Menyimpan objek `window.KLIN_TRANSLATIONS` berisi dua kunci utama (`id` dan `en`) untuk seluruh teks antarmuka, placeholder, caption galeri, alt text, metadata `<title>` & `<meta name="description">`, serta pesan validasi.
- **`assets/js/main.js`**: Mengelola:
  - Persistensi bahasa (`localStorage` key: `klin_lang`, default: `'id'`).
  - Render aman teks berformat `<em>` (tanpa injeksi HTML eksternal).
  - Sticky header & tombol kembali ke atas.
  - Active navigation link berdasarkan nama file URL saat ini.
  - Mobile drawer yang mendukung tombol `Esc`.
  - Scroll reveal melalui `IntersectionObserver` + fallback gambar jika terjadi kegagalan muat.
  - Tab interaktif, filter kategori + pencarian teks, FAQ accordion, slider testimoni, Lightbox keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
  - Data tabel tarif & kalkulator estimasi (`PRICING_ITEMS`) + pemilih zona kurir (`ZONES`).
  - Validasi formulir permintaan jemput sisi klien dan penyusunan tautan `wa.me`.

## 3. Dependensi Eksternal
- **Google Fonts**: `Fraunces`, `Plus Jakarta Sans`, dan `JetBrains Mono` dimuat via `<link href="https://fonts.googleapis.com/...">` dengan font fallback sistem (`Georgia`, `sans-serif`, `monospace`).
- **Google Maps Embed**: Hanya pada `pages/pickup-delivery.html` melalui `<iframe>` yang mengarah ke kawasan Kemang, Jakarta Selatan (contoh).
- Tidak ada library JS pihak ketiga (jQuery, React, Bootstrap, dll.).

## 4. Menjalankan Secara Lokal & Publikasi
- **Lokal**: Ekstrak ZIP, lalu jalankan `python3 -m http.server 8080` di dalam folder `KLIN_LAUNDRY_WEBSITE` atau buka lewat Live Server / double-click `index.html`.
- **Publikasi (Static Hosting)**: Unggah seluruh isi folder `KLIN_LAUNDRY_WEBSITE/` ke direktori publik (`public_html/` pada cPanel, atau root folder pada Netlify / Cloudflare Pages / GitHub Pages). Tidak diperlukan perintah `npm run build`.
- **HTTPS**: Aktifkan SSL/HTTPS di penyedia hosting dan arahkan HTTP ke HTTPS agar `canonical`, `og:image`, dan `localStorage` berjalan konsisten.

## 5. Batasan Teknis yang Diketahui
1. **Bilingual Client-Side**: Peralihan ID/EN dilakukan oleh JavaScript pada URL yang sama (bukan dua folder URL terpisah `/id/` dan `/en/`). Karena itu, crawler mesin pencari terutama membaca HTML default Bahasa Indonesia, dan kedua bahasa tidak boleh diklaim terindeks sebagai dua URL terpisah.
2. **Formulir Frontend-Only**: Formulir pada `pages/pickup-delivery.html` melakukan validasi sisi klien dan membuka draf pesan WhatsApp; tidak menyimpan data ke database maupun mengirim email otomatis.
3. **Kalkulator Estimasi**: `PRICING_ITEMS` dan `ZONES` disimpan di `assets/js/main.js` sehingga perubahan harga dan zona harus diperbarui langsung di file tersebut (bukan hanya di HTML).
4. **Placeholder Domain**: Seluruh URL `https://GANTI_DENGAN_DOMAIN_FINAL/` pada HTML, `sitemap.xml`, dan `robots.txt` wajib diganti dengan domain final sebelum dipublikasikan.
