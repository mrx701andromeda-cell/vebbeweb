# Konfigurasi dan Integrasi — Omah Svarna (D099)

## 1. Integrasi WhatsApp Resmi
1. Buka `assets/js/main.js`.
2. Cari (`Ctrl+F`): `var WA_NUMBER = "6281200000990";`
3. Ganti dengan nomor WhatsApp resmi hotel (tanpa `+` atau spasi), contoh: `var WA_NUMBER = "6281122334455";`.
4. Perbarui juga atribut `href` fallback tombol `.wa-float` di seluruh 12 HTML.

## 2. Integrasi Peta Google Maps Lokasi Asli
1. Buka `pages/panduan-menginap.html`.
2. Cari (`Ctrl+F`): `maps.google.com/maps?q=`
3. Ganti URL `src` iframe dengan URL embed resmi hotel Anda dari Google Maps (*Share → Embed a map*).

## 3. Integrasi Formulir Reservasi (Backend / Booking Engine)
Secara default, `#reservationDemoForm` di `pages/panduan-menginap.html` hanya memvalidasi dan menyimpan simulasi di `localStorage` browser.
Untuk produksi, Anda dapat:
- Mengarahkan tombol submit ke URL Booking Engine resmi (Cloudbeds, Little Hotelier, SiteMinder, dll.), **atau**
- Menghubungkan form ke endpoint backend sendiri / layanan form statis (Formspree, Web3Forms, Basin) melalui `fetch()` di `assets/js/main.js`, **atau**
- Mengalihkan hasil isian form ke pesan terformat WhatsApp Business.

## 4. Google Analytics / Tag Manager (Opsional)
Tambahkan snippet GA4 atau GTM Anda tepat sebelum tag penutup `</head>` pada ke-12 halaman HTML.

## 5. Penggantian Foto Tanpa Mengubah Struktur
Seluruh gambar disimpan di `assets/images/` berjumlah tepat **18 file WebP** (`01-lobby-arch-hero.webp` s.d. `18-ruang-meeting-kaca.webp`). Agar tidak perlu mengedit HTML, simpan foto baru dengan nama file, orientasi, dan rasio serupa.
