# Konfigurasi & Integrasi — Kalyana Retreat (D042)

## 1. Pengaturan Terpusat di `assets/js/translations.js`
Buka file `assets/js/translations.js`, lalu ubah objek `window.KALYANA_CONFIG`:
- `whatsappNumber`: nomor WhatsApp format internasional tanpa tanda `+`, spasi, atau strip (contoh demo: `'6281345678901'`).
- `phoneDisplay`: nomor telepon yang ditampilkan di halaman.
- `email`: alamat surel resmi pengelola villa.
- `instagramUrl` & `instagramHandle`: tautan dan username Instagram resmi.
- `facebookUrl`: tautan halaman Facebook resmi.
- `mapsUrl`: tautan Google Maps menuju titik properti asli.
- `storageKey`: biarkan `'kalyana_retreat_lang'` agar preferensi bahasa ID/EN tidak bentrok dengan situs lain.

> **Penting:** Selain di `translations.js`, teks statis nomor telepon, surel, alamat, dan tautan media sosial juga tertulis langsung di bagian *footer* serta kontak `index.html` sebagai *fallback* tanpa JavaScript. Lakukan *Find & Replace* di seluruh folder proyek saat mengganti kontak demo.

## 2. Integrasi WhatsApp
Semua tombol WhatsApp (`[data-wa-default]`, CTA unit di `detail-unit.html`, dan tombol hasil formulir `[data-wa-link]`) membentuk tautan `https://wa.me/<whatsappNumber>?text=<pesan>` secara otomatis.
- Uji klik di HP dan desktop setelah nomor diganti.
- Pesan otomatis menyesuaikan bahasa aktif (`id` atau `en`).

## 3. Google Maps Embed
Lokasi iframe peta berada di `index.html` pada elemen `<iframe class="map-iframe" ...>`:
1. Buka Google Maps → cari alamat villa asli klien.
2. Klik **Bagikan (Share)** → tab **Sematkan peta (Embed a map)** → salin URL pada atribut `src="..."`.
3. Ganti nilai `src` pada `index.html` (dan perbarui `title` serta tautan `Buka di Google Maps`).

## 4. Formulir Pertanyaan Ketersediaan (Tanpa Server)
Formulir demo di modal (`#inquiryModal`) dan di `pages/pengalaman.html` bekerja sepenuhnya di sisi klien:
- Memvalidasi Nama, Nomor WhatsApp (minimal 9 digit), dan Tanggal Check-in.
- Menampilkan ringkasan sementara di layar (tidak disimpan ke server/database).
- Menampilkan tombol **Kirim via WhatsApp** dengan pesan yang sudah terisi otomatis.

Jika klien di kemudian hari memerlukan penyimpanan database atau notifikasi surel otomatis, hubungkan atribut `action` formulir ke layanan pihak ketiga (mis. Formspree/backend khusus) — hal tersebut berada di luar lingkup *Business Web Basic*.

## 5. Font & Aset Eksternal
- `assets/css/style.css` memuat font `Outfit`, `Plus Jakarta Sans`, dan `IBM Plex Mono` dari Google Fonts.
- Pastikan server produksi memiliki akses HTTPS normal agar font tampil konsisten.
- Tidak ada skrip pelacakan (Analytics/Pixel) yang terpasang secara default. Jika klien meminta pemasangan Google Analytics/Tag Manager atau verifikasi Google Search Console, tambahkan tepat sebelum `</head>` di seluruh 6 file HTML setelah akun resmi tersedia.
