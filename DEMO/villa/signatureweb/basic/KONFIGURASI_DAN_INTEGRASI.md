# Konfigurasi dan Integrasi — Lembayung Villa

Website ini bersifat statis murni tanpa server backend, basis data, atau payment gateway. Berikut panduan penyesuaian konfigurasi sebelum digunakan untuk bisnis asli.

## 1. Pusat Konfigurasi (`assets/js/translations.js`)
Ubah objek `window.LEMBAYUNG_CONFIG` di bagian atas file:
- `brand`: Nama resmi villa Anda.
- `whatsappNumber`: Nomor WhatsApp format internasional tanpa `+`, spasi, atau tanda hubung (contoh: `6281234567890`).
- `phoneDisplay`: Format nomor telepon untuk tampilan teks.
- `email`: Alamat email reservasi resmi.
- `domain`: Domain produksi dengan `https://` tanpa garis miring di akhir (contoh: `https://namavilla.com`).
- `addressId` / `addressEn`: Alamat lengkap properti dalam Bahasa Indonesia dan Inggris.
- `mapsEmbed` / `mapsLink`: URL embed dan tautan Google Maps resmi.

## 2. Integrasi Tautan WhatsApp & Formulir Demo
- Semua tautan bertanda `data-wa-link` otomatis diperbarui oleh `main.js` mengikuti `whatsappNumber` dan bahasa aktif (`id` / `en`).
- Formulir `#lv-inquiry-form` di `pages/paket-penawaran.html` bekerja 100% di sisi klien: memvalidasi nama, email, tanggal check-in, dan jumlah malam lalu menampilkan tautan **Buka Chat WhatsApp** yang berisi draf pesan terformat.
- Untuk menyimpan data ke server atau mengirim email otomatis, hubungkan event `submit` pada `initReservationForm()` di `assets/js/main.js` ke layanan form endpoint milik Anda (misalnya backend internal, webhook, atau Formspree) setelah situs dipublikasikan.

## 3. Penggantian Peta Lokasi (`pages/tentang-villa.html`)
1. Buka Google Maps, cari koordinat villa Anda.
2. Klik **Bagikan → Sematkan peta → Salin HTML**.
3. Ganti nilai `src="..."` pada elemen `<iframe class="map-frame">` di `pages/tentang-villa.html` serta tautan `href="https://maps.google.com/?q=..."` pada tombol **Buka di Google Maps**.

## 4. Domain Produksi, `robots.txt`, & `sitemap.xml`
- Ganti seluruh teks `https://lembayungvilla.example` di:
  - Semua tag `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD (`index.html`).
  - `robots.txt` (baris `Sitemap:`).
  - `sitemap.xml` (semua elemen `<loc>`).
- Rincian kode asli (`KODE SAAT INI`) dan penanda `Ctrl+F` tersedia lengkap di `README_PANDUAN_PENGGANTIAN.md`.

## 5. Penyesuaian Data Unit Villa & Tarif
Edit array `window.LEMBAYUNG_UNITS` di `assets/js/translations.js` untuk mengubah:
- Nama unit (`nameId`, `nameEn`), jumlah kamar, kapasitas tamu, dan luas bangunan.
- Ukuran kolam privat, kamar mandi, dan dapur.
- Tarif indikatif (`rateId`, `rateEn`) serta label satuan (`unitId`, `unitEn`).
- Daftar fasilitas privat (`amenitiesId`, `amenitiesEn`) dan teks `alt` gambar (`altId`, `altEn`).

Perbarui juga teks statis awal (fallback tanpa JS) pada `index.html` dan `pages/tipe-villa.html` agar selalu serasi dengan `translations.js`.
