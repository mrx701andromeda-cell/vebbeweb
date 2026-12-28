# README TEKNIS — Rumah Sela (D080)

Dokumentasi teknis ini cocok 100% dengan struktur folder dan file aktual di dalam `Rumah_Sela_WEBSITE/`.

## 1. Peta Struktur Folder Aktual
```text
Rumah_Sela_WEBSITE/
├── index.html                        # 01. Beranda Kos
├── pages/
│   ├── tentang.html                  # 02. Tentang Hunian
│   ├── tipe-kamar.html               # 03. Tipe Kamar
│   ├── detail-kamar.html             # 04. Detail Kamar
│   ├── fasilitas.html                # 05. Fasilitas Bersama
│   ├── harga.html                    # 06. Harga & Periode Sewa
│   ├── lokasi.html                   # 07. Lokasi & Lingkungan
│   └── aturan.html                   # 08. Aturan Penghuni
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D080, responsif desktop/tablet/HP
│   ├── js/
│   │   ├── data.js                   # Konfigurasi kontak, daftar 10 foto, data 3 tipe kamar & kalkulasi sewa
│   │   ├── translations.js           # Kamus lengkap bilingual ID / EN
│   │   └── main.js                   # Logika UI interaktif, bilingual switcher, filter, Lightbox, form demo
│   ├── images/                       # Tepat 10 foto JPG lokal
│   │   ├── 01-hero-eksterior.jpg
│   │   ├── 02-kamar-deluxe.jpg
│   │   ├── 03-kamar-standar.jpg
│   │   ├── 04-kamar-mandi.jpg
│   │   ├── 05-dapur-bersama.jpg
│   │   ├── 06-ruang-bersama-parkir.jpg
│   │   ├── 07-fasad-roster-cobalt.jpg
│   │   ├── 08-sudut-kerja-deluxe.jpg
│   │   ├── 09-area-taman-dapur.jpg
│   │   └── 10-area-parkir-kanopi.jpg
│   └── icons/
│       └── logo-mark.svg             # Monogram lengkung RS (cobalt)
├── favicon.svg                       # Favicon SVG
├── sitemap.xml                       # Peta situs XML untuk 8 halaman
├── robots.txt                        # Pengaturan perayap mesin pencari
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File CSS & JavaScript
- **`assets/css/style.css`**: Sistem desain murni CSS3 dengan CSS custom properties (`:root`), tipografi `Outfit` + `Plus Jakarta Sans`, palet cloud white (`#F7F9FC` / `#FFFFFF`), graphite (`#1C222A`), dan cobalt (`#1B4FD8`), pembatas lengkung SVG kontinu (`.curve-divider`), tata letak responsif breakpoint `1100px`, `960px`, dan `640px`, serta dukungan `prefers-reduced-motion`.
- **`assets/js/data.js`**: Menyimpan `SITE_CONFIG` (nomor WA, email, alamat, biaya parkir/penghuni tambahan), `GALLERY_PHOTOS` (tepat 10 objek foto dengan caption & alt ID/EN), `ROOM_TYPES` (3 tipe kamar), dan fungsi murni `formatIDR`, `filterRooms`, `getRoomById`, `calculateEstimate`, `buildWhatsAppUrl`.
- **`assets/js/translations.js`**: Menyimpan objek `RUMAH_SELA_I18N` berisi pasangan teks `id` (default) dan `en` untuk seluruh antarmuka, metadata `<title>`/`meta description`, navigasi, heading, isi, form, pesan error, Lightbox, serta footer.
- **`assets/js/main.js`**: Menginisialisasi sticky header, navigasi mobile drawer, tombol pengalih bahasa ID/EN (persisten lewat `localStorage` key `rumah_sela_lang`), fallback gambar rusak, render kartu kamar, filter tipe kamar, switcher halaman `detail-kamar.html?room=...`, Lightbox galeri keyboard (`ArrowLeft`, `ArrowRight`, `Escape`), simulasi estimasi sewa, accordion aturan penghuni, validasi form survei demo, animasi scroll reveal (`IntersectionObserver`), dan tombol kembali ke atas.

## 3. Dependensi & Layanan Eksternal
- **Tidak ada framework / bundler / `node_modules`** yang dibutuhkan untuk menjalankan website ini.
- **Google Fonts**: `Outfit` dan `Plus Jakarta Sans` dimuat melalui `<link>` CDN Google Fonts pada `<head>` setiap halaman HTML (dilengkapi fallback `system-ui, -apple-system, sans-serif` bila offline).
- **OpenStreetMap Embed (`pages/lokasi.html`)**: Peta interaktif ringan menggunakan `<iframe>` `openstreetmap.org/export/embed.html` yang dapat diganti dengan embed Google Maps asli milik pelanggan.
- **WhatsApp Click-to-Chat (`wa.me`)**: Seluruh CTA WhatsApp merakit URL `https://wa.me/<nomor>?text=...` di sisi klien menggunakan nomor di `assets/js/data.js`.

## 4. Cara Menjalankan & Publikasi (Deploy)
- **Lokal langsung**: Buka `index.html` di browser atau jalankan `python3 -m http.server 8000` di dalam folder `Rumah_Sela_WEBSITE/`.
- **Publikasi ke Hosting Statis** (cPanel/public_html, Netlify, Vercel, Cloudflare Pages, GitHub Pages):
  1. Unggah seluruh isi folder `Rumah_Sela_WEBSITE/` ke direktori root publik (`public_html` atau root proyek hosting).
  2. Pastikan `index.html` berada tepat di root direktori publik.
  3. Aktifkan SSL/HTTPS di panel hosting dan paksa redirect HTTP ke HTTPS.
  4. **Tidak perlu proses build** (`npm run build` tidak diperlukan).

## 5. Batasan Teknis yang Diketahui
- Website bersifat **statis murni** (tanpa backend, tanpa database, tanpa login/admin, tanpa CMS, tanpa payment gateway, tanpa booking otomatis).
- Sistem bilingual ID/EN bekerja **di sisi klien pada URL yang sama** (`localStorage`). Artinya, mesin pencari mengindeks versi default Bahasa Indonesia pada tiap file HTML; versi Bahasa Inggris tidak memiliki URL terpisah yang terindeks sendiri.
- Formulir survei (`pages/lokasi.html`) hanya melakukan validasi di browser dan membuat tautan draf WhatsApp, tidak menyimpan data ke server.
- Untuk melihat seluruh teks yang berubah melalui `data-i18n`, JavaScript harus aktif di browser pengunjung (isi default Bahasa Indonesia tetap tertulis langsung di HTML sebagai cadangan awal).
