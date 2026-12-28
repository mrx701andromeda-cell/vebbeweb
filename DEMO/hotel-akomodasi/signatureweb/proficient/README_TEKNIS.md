# README TEKNIS — Laras Boutique Stay (D087)

Dokumen ini menjelaskan struktur folder aktual, fungsi setiap file, teknologi yang digunakan, cara menjalankan secara lokal, cara publikasi, serta batasan teknis website **Laras Boutique Stay**.

## 1. Peta Struktur Folder Aktual

```text
Laras_Boutique_Stay_WEBSITE/
├── index.html                        # 01. Beranda Hotel (+ JSON-LD Hotel)
├── pages/
│   ├── tentang.html                  # 02. Tentang Hotel (+ Google Maps embed)
│   ├── tipe-kamar.html               # 03. Tipe Kamar (+ Filter & tabel perbandingan)
│   ├── detail-kamar.html             # 04. Detail Kamar (+ Tab 4 kamar & kebijakan)
│   ├── fasilitas.html                # 05. Fasilitas Hotel
│   ├── restoran.html                 # 06. Restoran & Dining (+ Tab menu)
│   ├── paket-menginap.html           # 07. Paket Menginap
│   ├── pengalaman.html               # 08. Pengalaman & Aktivitas
│   ├── galeri.html                   # 09. Galeri Properti (14 foto + Lightbox)
│   └── penawaran.html                # 10. Penawaran Khusus (+ Filter promo)
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D087 (responsive, variabel CSS)
│   ├── js/
│   │   ├── translations.js           # Kamus lengkap bilingual ID & EN
│   │   └── main.js                   # Logika interaksi frontend & bahasa
│   ├── images/                       # Tepat 14 foto lokal JPG terkurasi
│   │   ├── 01-lobby-sanctuary.jpg
│   │   ├── 02-room-deluxe-king.jpg
│   │   ├── 03-room-premier-suite.jpg
│   │   ├── 04-room-courtyard-twin.jpg
│   │   ├── 05-spa-sanctuary.jpg
│   │   ├── 06-restaurant-dining.jpg
│   │   ├── 07-courtyard-pool.jpg
│   │   ├── 08-suite-bathroom.jpg
│   │   ├── 09-room-executive-suite.jpg
│   │   ├── 10-yoga-experience.jpg
│   │   ├── 11-fitness-studio.jpg
│   │   ├── 12-event-salon.jpg
│   │   ├── 13-coffee-breakfast.jpg
│   │   └── 14-hotel-facade-evening.jpg
│   ├── icons/
│   │   ├── laras-monogram.svg        # Monogram identitas Laras Boutique Stay
│   │   ├── icon-location.svg         # Ikon lokasi lokal
│   │   └── icon-whatsapp.svg         # Ikon chat WhatsApp lokal
│   └── fonts/                        # Kosong (font dimuat via Google Fonts CDN)
├── sitemap.xml                       # Peta situs XML untuk 10 URL
├── robots.txt                        # Aturan crawling dasar
├── favicon.svg                       # Favicon SVG tab browser
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Utama
- **`assets/css/style.css`**: Menampung seluruh token warna (`:root`), tipografi (`Plus Jakarta Sans` & `DM Sans`), layout grid responsif mobile-first, gaya header mengambang, arch media frame, komponen kartu, modal reservasi, lightbox, slider, dan animasi reveal.
- **`assets/js/translations.js`**: Menyimpan objek `window.LARAS_I18N` berisi pasangan kunci bahasa `id` (default) dan `en` untuk seluruh 378 titik teks di 10 halaman.
- **`assets/js/main.js`**: Mengelola pergantian bahasa & persistensi `localStorage` (`laras_lang`), header sticky, dropdown navigasi, drawer mobile, filter kategori, tab (termasuk deep-link `#hash`), lightbox galeri, slider testimoni, accordion FAQ, validasi formulir informasi reservasi frontend, tombol back-to-top, dan IntersectionObserver reveal.

## 3. Teknologi & Dependensi Eksternal
- HTML5 semantik, CSS3 modern (Grid, Flexbox, CSS Custom Properties, `backdrop-filter`), Vanilla JavaScript ES6+.
- **Tidak memerlukan `node_modules` atau proses build.**
- Dependensi eksternal ringan (dengan fallback sistem):
  - Google Fonts (`Plus Jakarta Sans` dan `DM Sans`).
  - Google Maps iframe embed pada `pages/tentang.html`.

## 4. Cara Menjalankan & Publikasi
- **Lokal**: Buka langsung `index.html` di browser atau jalankan server statis lokal (`python3 -m http.server 8080`, Live Server VS Code, atau `npx serve`).
- **Deployment / Hosting**: Unggah seluruh isi folder `Laras_Boutique_Stay_WEBSITE/` ke root direktori publik (`public_html`, Netlify, Vercel, Cloudflare Pages, atau hosting statis lain) dengan `index.html` berada di tingkat teratas. Pastikan SSL/HTTPS aktif dan domain pada metadata SEO, `sitemap.xml`, dan `robots.txt` telah diperbarui.

## 5. Batasan Teknis yang Diketahui
- Pergantian bahasa ID/EN dilakukan di sisi klien pada URL yang sama menggunakan `translations.js` dan `localStorage` (bukan subfolder terpisah `/id/` dan `/en/`). Karena itu, mesin pencari mengindeks bahasa default pada HTML awal (Bahasa Indonesia).
- Formulir reservasi tidak mengirim email otomatis atau menyimpan ke database; data dikonversi menjadi draf pesan WhatsApp.
- Folder `assets/fonts/` sengaja tidak diisi file `.woff2` lokal untuk menjaga ukuran ZIP tetap ringan dan menggunakan Google Fonts dengan fallback `system-ui`.
