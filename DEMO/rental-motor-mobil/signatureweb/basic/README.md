# Kelana Wheels — Website Demo Statis (D076 · Signature Web Basic)

Website multipage statis murni (**HTML, CSS, JavaScript**) untuk **Kelana Wheels** (kategori **Rental Mobil** (fokus mobil, sesuai opsi *Rental Motor / Mobil*), paket **Signature Web Basic**).

## Identitas & Batas Paket
- **Jumlah Halaman HTML:** Tepat **8 halaman** (`index.html` + 7 halaman di `pages/`)
- **Jumlah Foto Unik Lokal:** Tepat **10 file JPEG** di `assets/images/`
- **Jumlah Tag `<img>` Statis Total di 8 Halaman HTML:** Tepat **10 tag `<img>`** (1:1 tanpa duplikasi antarhalaman HTML)
  - `index.html`: 1 `<img>` (`01-hero-coastal-drive.jpg`)
  - `pages/tentang-rental.html`: 1 `<img>` (`08-interior-cockpit-detail.jpg`)
  - `pages/katalog-kendaraan.html`: 6 `<img>` (`02-car-crossover-touring.jpg` sampai `07-car-sedan-executive.jpg`)
  - `pages/detail-kendaraan.html`: 0 static `<img>` (foto unit aktif dirender dinamis via JavaScript dari `assets/images/` di dalam `#vd-img-slot`)
  - `pages/paket-sewa.html`: 1 `<img>` (`10-roadtrip-route-scenic.jpg`)
  - `pages/syarat-penyewaan.html`: 0 `<img>`
  - `pages/layanan-antar-jemput.html`: 1 `<img>` (`09-delivery-airport-pickup.jpg`)
  - `pages/panduan-penyewaan.html`: 0 `<img>`
- **Arah Visual:** Retro-modern grand touring — palet Midnight Navy (`#0B192C`), Pale Blue (`#CFE0EE`), dan Brushed Silver (`#C4CCD4`), tipografi `Cormorant Garamond`, `Barlow Condensed`, dan `Inter`, motif kontur topografi & koordinat lokasi, serta header *split-centered crest*.
- **Bahasa:** Bilingual **Bahasa Indonesia (default)** dan **English** via `assets/js/translations.js` (tersimpan di `localStorage` kunci `kelana_wheels_lang`).

## Struktur Folder
```text
KELANA_WHEELS_WEBSITE/
├── index.html
├── pages/
│   ├── tentang-rental.html
│   ├── katalog-kendaraan.html
│   ├── detail-kendaraan.html
│   ├── paket-sewa.html
│   ├── syarat-penyewaan.html
│   ├── layanan-antar-jemput.html
│   └── panduan-penyewaan.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── translations.js
│   │   └── main.js
│   ├── icons/
│   │   ├── whatsapp.svg
│   │   └── arrow-up.svg
│   └── images/ (10 file JPEG unik)
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Pemetaan Menu Navigasi (6 Elemen Utama)
1. **Beranda** → `index.html`
2. **Armada** (dropdown) → `pages/katalog-kendaraan.html`, `pages/detail-kendaraan.html`
3. **Paket Sewa** → `pages/paket-sewa.html`
4. **Layanan** (dropdown) → `pages/layanan-antar-jemput.html`, `pages/panduan-penyewaan.html`
5. **Info** (dropdown) → `pages/tentang-rental.html`, `pages/syarat-penyewaan.html`
6. **Pengalih Bahasa `ID / EN`** → tersinkronisasi lintas halaman

## Fitur yang Bekerja (Frontend Statis)
- Navigasi multipage sticky + active state + dropdown aksesibel + mobile drawer
- Bilingual ID/EN penuh lintas 8 halaman (menyimpan pilihan di `localStorage`)
- Filter Katalog Mobil (`Semua Mobil`, `SUV & Wagon`, `Sedan & Coupe`, `Otomatis`, `Manual`) dengan penghitung jumlah unit
- Lembar Detail Kendaraan dinamis (`?unit=KW-01..KW-06`) + kalkulator estimasi durasi (`Harian`/`Mingguan`/`Bulanan`) + tambahan opsional + tautan WhatsApp terisi otomatis
- Galeri Lightbox interaktif dengan navigasi keyboard (`Esc`, `←`, `→`)
- FAQ Accordion di halaman Panduan Penyewaan
- Formulir ringkasan pemesanan dengan validasi sisi klien yang membuat draf pesan WhatsApp
- Tombol WhatsApp mengambang & tombol Kembali ke Atas
- Integrasi embed Google Maps lokasi garasi demo
- Animasi *scroll reveal* yang menghormati `prefers-reduced-motion`

## Fitur yang Memerlukan Layanan / Backend Eksternal
- Reservasi/booking otomatis dan pengecekan stok armada secara *real-time*
- Penyimpanan data formulir ke database / email otomatis
- Payment gateway, login pengguna, dashboard admin, atau CMS
- Seluruh tarif, alamat, nomor WhatsApp, email, dan domain (`kelanawheels.example`) adalah **data demo**.

## Cara Menjalankan Lokal
1. Ekstrak `076_KELANA_WHEELS_WEBSITE_FINAL.zip`.
2. Buka `KELANA_WHEELS_WEBSITE/index.html` langsung di browser, atau jalankan server statis sederhana:
   - Python: `python3 -m http.server 8080` di dalam folder `KELANA_WHEELS_WEBSITE`, lalu buka `http://localhost:8080/`.
   - VS Code: gunakan ekstensi *Live Server*.
