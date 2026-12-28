# README TEKNIS — Nadi Wellness (D072)

Dokumen ini menjelaskan struktur aktual, arsitektur file, teknologi, cara menjalankan, dan batasan teknis website statis **Nadi Wellness**.

## 1. Peta Struktur Folder Aktual
```text
NADI_WELLNESS_WEBSITE/
├── index.html                        # Halaman 01: Beranda Spa
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Spa
│   ├── treatment.html                # Halaman 03: Daftar Treatment (Filter)
│   ├── detail-treatment.html         # Halaman 04: Detail Treatment (Tab + SVG)
│   ├── paket.html                    # Halaman 05: Paket Perawatan (Accordion)
│   ├── terapis.html                  # Halaman 06: Terapis & Keahlian
│   ├── fasilitas.html                # Halaman 07: Fasilitas Spa
│   ├── ritual.html                   # Halaman 08: Pengalaman & Ritual (Timeline + Tab)
│   ├── harga.html                    # Halaman 09: Harga, FAQ, Form Demo & Peta
│   └── galeri.html                   # Halaman 10: Galeri 14 Foto & Lightbox
├── assets/
│   ├── css/
│   │   └── style.css                 # Seluruh gaya, layout bento, bingkai lengkung, responsivitas
│   ├── js/
│   │   ├── translations.js           # Kamus lengkap ID/EN, metadata, data detail/galeri/harga
│   │   └── main.js                   # Mesin interaksi vanilla JS
│   └── images/
│       ├── 01-arch-sanctuary-hero.webp
│       ├── 02-couple-vault-suite.webp
│       ├── 03-thermal-basalt-sauna.webp
│       ├── 04-botanical-apothecary.webp
│       ├── 05-courtyard-tea-lounge.webp
│       ├── 06-warm-oil-ritual.webp
│       ├── 07-single-suite-plinth.webp
│       ├── 08-oxblood-alcove-mirror.webp
│       ├── 09-linen-bed-detail.webp
│       ├── 10-basalt-soak-arch.webp
│       ├── 11-cedar-dry-sauna.webp
│       ├── 12-amber-elixir-vials.webp
│       ├── 13-herbal-compress-stones.webp
│       └── 14-tea-parlor-table.webp
├── favicon.svg                       # Monogram lengkung & pulse SVG
├── sitemap.xml                       # Peta situs XML untuk 10 halaman
├── robots.txt                        # Arahan crawler & tautan sitemap
├── README.md                         # Ringkasan umum paket & demo
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian konten & kode SEO aktual
├── README_TEKNIS.md                  # Dokumentasi ini
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar pemeriksaan QA pra-rilis
└── KONFIGURASI_DAN_INTEGRASI.md      # Tabel status layanan & integrasi
```

## 2. Teknologi & Dependensi
- **HTML5 semantik** — Tanpa framework, tanpa bundler, tanpa proses `npm install` atau `build`.
- **CSS3 murni** — Menggunakan CSS Custom Properties (`:root`), CSS Grid (12-kolom modular bento), Flexbox, dan Media Queries (`1180px`, `1024px`, `900px`, `640px`, `520px`).
- **JavaScript Vanilla (ES5/ES6 kompatibel luas)** — Tanpa library eksternal sehingga cepat dan bebas konflik dependensi.
- **Google Fonts (CDN eksternal opsional):** `Barlow Condensed`, `Plus Jakarta Sans`, `IBM Plex Mono`. Jika dibuka offline tanpa internet, browser otomatis beralih ke font sistem cadangan (`Arial Narrow`, `Segoe UI`, monospace).
- **Google Maps Embed (iframe eksternal):** Memuat peta lokasi demo Kemang Selatan.

## 3. Cara Kerja Sistem Bilingual (ID / EN)
- Sumber seluruh terjemahan berada di `assets/js/translations.js` (`window.NADI_I18N`, `window.NADI_PAGE_META`, `window.NADI_DETAILS`, `window.NADI_GALLERY`, `window.NADI_PRICING`).
- Bahasa awal adalah Bahasa Indonesia (`DEFAULT_LANG = 'id'`).
- Saat pengunjung mengklik tombol **ID / EN**, nilai disimpan ke `localStorage` dengan kunci `nadi_lang` lalu seluruh elemen bertanda `data-i18n`, `data-i18n-placeholder`, dan `data-i18n-aria`, serta `<title>` dan `<meta name="description">`, diperbarui otomatis di sisi klien.
- **Catatan SEO Bilingual:** Karena pergantian bahasa terjadi di sisi klien pada URL yang sama (bukan folder `/en/` terpisah), mesin pencari pada umumnya mengindeks versi HTML statis default (Bahasa Indonesia).

## 4. Cara Menjalankan & Publikasi
- **Lokal:** Ekstrak ZIP, lalu buka `index.html` atau gunakan `python3 -m http.server 8080` di dalam folder `NADI_WELLNESS_WEBSITE/`.
- **Publikasi (Deployment):** Unggah seluruh isi folder `NADI_WELLNESS_WEBSITE/` ke *root public directory* hosting statis (misalnya `public_html` pada cPanel, Netlify Drop, Cloudflare Pages, atau Vercel Static). Pastikan SSL/HTTPS aktif.

## 5. Batasan Teknis yang Diketahui
- Formulir reservasi berjalan **frontend-only** (validasi + ringkasan + tautan `wa.me`). Tidak menyimpan data ke database atau mengirim email otomatis.
- Tidak tersedia panel admin, login, CMS, atau pembayaran online.
- Jika ada path gambar gagal dimuat, `main.js` menampilkan kotak fallback CSS berlabel teks agar tidak muncul ikon gambar rusak.
