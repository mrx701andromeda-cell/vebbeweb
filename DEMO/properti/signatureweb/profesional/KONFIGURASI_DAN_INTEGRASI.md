# Konfigurasi dan Status Integrasi — Ruang Milik (D103)

Dokumen ini menjelaskan secara transparan fitur mana yang sudah berjalan penuh di sisi klien (browser), fitur mana yang menggunakan data demo/tautan eksternal, dan layanan pihak ketiga mana yang **tidak termasuk** dalam paket website statis ini.

---

## Ringkasan Status Fitur & Integrasi

| Komponen / Fitur | Status Saat Ini | Lokasi File Utama | Keterangan |
|---|---|---|---|
| Navigasi 12 halaman HTML & menu dropdown | **Aktif (Frontend)** | Semua HTML + `assets/js/main.js` | Seluruh tautan menggunakan path relatif yang valid |
| Pengalih bahasa ID / EN + simpan preferensi | **Aktif (Frontend)** | `assets/js/translations.js`, `main.js` | Tersimpan di `localStorage` (`ruang_milik_lang`) |
| Filter & urutkan katalog properti | **Aktif (Frontend)** | `pages/katalog-properti.html`, `main.js` | Data berasal dari `window.RM_PROPERTIES` (8 unit demo) |
| Detail unit dinamis (`?unit=<id>`) | **Aktif (Frontend)** | `pages/detail-properti.html`, `main.js` | Membaca parameter URL; otomatis fallback ke unit pertama jika parameter kosong |
| Kalkulator simulasi KPR | **Aktif (Frontend — Simulasi)** | `pages/skema-pembelian.html`, `main.js` | Hitungan anuitas dilakukan di browser; bukan penawaran resmi bank |
| Galeri 18 foto & Lightbox keyboard | **Aktif (Frontend)** | `pages/galeri-visualisasi.html`, `main.js` | Filter kategori + tombol/panah keyboard + `Esc` |
| Slider testimoni penghuni | **Aktif (Frontend — Data Demo)** | `pages/portofolio-proyek.html`, `main.js` | Membaca 4 testimoni contoh di `window.RM_TESTIMONIALS` |
| FAQ accordion & tab informasi | **Aktif (Frontend)** | `pages/panduan-pembeli.html`, `main.js` | Interaksi aksesibel tanpa dependensi eksternal |
| Formulir jadwal survei (`#form-survei`) | **Demo (Frontend + WhatsApp Handoff)** | `pages/panduan-pembeli.html`, `main.js` | Tidak mengirim ke database; memvalidasi input lalu membuat tautan `wa.me` siap kirim |
| Tautan WhatsApp & Telepon | **Demo (Siap Ganti)** | `assets/js/translations.js` (`RM_CONFIG`) | Menggunakan nomor demo `6281300001030` |
| Peta Google Maps embed | **Embed Demo (Butuh Internet)** | `pages/lokasi-akses.html` | Koordinat demo `-7.741220,110.371180`; ganti URL `src` iframe ke lokasi resmi |
| Google Fonts (`Fraunces`, `Manrope`) | **CDN Eksternal** | `<head>` seluruh 12 HTML | Fallback ke font serif/sans lokal bila offline |
| SEO Meta, OpenGraph, `sitemap.xml`, `robots.txt`, JSON-LD | **Siap Pakai (Domain Demo)** | 12 HTML, `sitemap.xml`, `robots.txt` | Ganti `DOMAIN-DEMO-RUANGMILIK.example` sesuai `README_PANDUAN_PENGGANTIAN.md` |
| Backend database / CRM / API server | **Tidak Termasuk** | — | Paket ini murni website statis HTML/CSS/JS |
| Pengiriman email otomatis (SMTP / Formspree) | **Tidak Termasuk** | — | Dapat ditambahkan sendiri dengan mengganti handler submit `#form-survei` |
| Google Analytics (GA4) / Meta Pixel | **Tidak Termasuk** | — | Tambahkan skrip resmi sebelum `</head>` bila dibutuhkan |
| CMS / Dashboard admin untuk edit unit | **Tidak Termasuk** | — | Edit data unit langsung di `assets/js/translations.js` |
| Integrasi bank / booking fee / payment gateway | **Tidak Termasuk** | — | Tidak ada pemrosesan transaksi online |

---

## Cara Menghubungkan Layanan Eksternal (Opsional)

### 1. Formulir Survei ke Email / Formspree
Saat ini formulir `#form-survei` pada `pages/panduan-pembeli.html` mengarahkan calon pembeli ke WhatsApp dengan pesan terisi otomatis. Jika Anda ingin menerima *leads* langsung ke email:
- Daftar layanan form pihak ketiga seperti **Formspree** atau **Web3Forms**, lalu tambahkan `fetch()` menuju endpoint mereka di dalam handler submit `#form-survei` pada `assets/js/main.js` (sambil tetap mempertahankan ringkasan WhatsApp sebagai opsi cepat).

### 2. Google Analytics 4 (GA4)
Tempelkan cuplikan resmi `gtag.js` milik properti GA4 Anda tepat sebelum tag penutup `</head>` pada halaman yang ingin diukur (disarankan pada seluruh 12 file HTML).

### 3. Google Search Console
Setelah domain HTTPS aktif dan `DOMAIN-DEMO-RUANGMILIK.example` sudah diganti di semua file, verifikasi kepemilikan domain melalui metode DNS TXT atau file HTML verifikasi Google Search Console, lalu kirimkan URL `/sitemap.xml`.

### 4. Konfigurasi Email & WhatsApp Resmi
Cukup ubah satu tempat untuk sebagian besar halaman: objek `window.RM_CONFIG` di bagian atas `assets/js/translations.js`, lalu selaraskan juga blok JSON-LD `RealEstateAgent` pada `index.html`.
