# Konfigurasi dan Integrasi — Paviliun Tujuh

Panduan ringkas untuk menghubungkan website statis **Paviliun Tujuh** ke domain produksi, kontak bisnis asli, dan layanan eksternal opsional.

## 1. Penggantian Identitas & Kontak Utama
Buka `assets/js/translations.js` dan perbarui objek `window.PAVILIUN_CONFIG`:
- `brand`: Nama bisnis resmi (saat ini `'Paviliun Tujuh'`).
- `domain`: Domain produksi dengan `https://` tanpa garis miring di akhir (ganti `'https://paviliuntujuh.example'`).
- `phoneDisplay`: Format tampil nomor telepon (`'+62 813-0000-0560'`).
- `whatsappNumber`: Nomor WhatsApp format internasional **tanpa tanda `+`, spasi, atau strip** (contoh: `'6281234567890'`).
- `email`: Alamat surel bisnis resmi.
- `instagram` & `tiktok`: URL profil media sosial asli.
- `mapsUrl` & `mapsEmbed`: Tautan dan koordinat Google Maps lokasi rumah kos sebenarnya.

> **Penting:** Setelah mengganti `mapsEmbed` di `translations.js`, perbarui juga atribut `src` pada tag `<iframe>` Google Maps di `pages/lokasi-lingkungan.html` dan `pages/aturan-penghuni.html`, serta nilai `href` kontak statis di footer seluruh 8 file HTML.

## 2. Penggantian Foto (Tetap Maksimal 12 Foto)
Simpan file foto baru berformat `.webp` di `assets/images/` dengan nama file yang **sama** atau perbarui referensi nama file di `window.PAVILIUN_ROOMS`, `window.PAVILIUN_GALLERY`, serta tag `<img src="...">` di file HTML.
Disarankan rasio:
- `hero-paviliun-courtyard.webp`: 16:9 (± 1600×900 px)
- Foto kamar & fasilitas lainnya: 4:3 atau 16:10 (± 800–1200 px sisi panjang)

## 3. Pengaktifan Google Maps Produksi
Gunakan kode **Embed a map** resmi dari Google Maps untuk titik lokasi asli:
1. Buka Google Maps dan pilih pin alamat rumah kos.
2. Pilih **Bagikan (Share)** → **Sematkan peta (Embed a map)**.
3. Salin URL pada atribut `src="https://www.google.com/maps/embed?..."`.
4. Tempelkan URL tersebut pada `<iframe>` di `pages/lokasi-lingkungan.html` dan `pages/aturan-penghuni.html`.

## 4. Integrasi Formulir Pengiriman Otomatis (Opsional)
Saat ini formulir survei di `pages/aturan-penghuni.html` memvalidasi input di browser lalu menyusun pesan WhatsApp. Jika Anda memerlukan pengiriman email otomatis atau pencatatan ke Google Sheets/CRM, Anda dapat menghubungkan form tersebut ke layanan pihak ketiga seperti **Formspree**, **Netlify Forms**, atau webhook backend khusus (memerlukan pekerjaan/konfigurasi tambahan).

## 5. Analitik & Indexing (Opsional Setelah Domain Aktif)
- Daftarkan domain resmi ke **Google Search Console**, lalu kirimkan URL `https://domainanda.com/sitemap.xml`.
- Jika ingin menggunakan Google Analytics 4 atau analitik privasi lain, sisipkan skrip resminya di `<head>` seluruh 8 halaman HTML setelah mendapatkan izin/ID properti asli.
