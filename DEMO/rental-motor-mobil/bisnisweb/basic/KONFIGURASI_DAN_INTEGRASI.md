# KONFIGURASI_DAN_INTEGRASI — Roda Kencana (D040)

Daftar seluruh layanan, fitur, dan konfigurasi eksternal beserta status implementasi aktual pada website statis `RODA_KENCANA_WEBSITE/`.

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi Multipage 6 Halaman | Sudah berfungsi (frontend) | Tidak ada | `index.html`, `pages/*.html` | Siap pakai; pastikan struktur folder tetap utuh saat unggah | Klik seluruh 6 menu di desktop & HP |
| Pengalih Bahasa ID / EN | Sudah berfungsi (frontend) | Teks final bisnis ID & EN | `assets/js/translations.js` | Sesuaikan teks di `window.RK_TRANSLATIONS` dan `window.RK_FLEET` | Ganti `ID`/`EN`, pindah halaman, refresh browser |
| Filter Katalog & Kalkulator Estimasi | Sudah berfungsi (frontend) | Harga & spesifikasi armada asli | `assets/js/translations.js`, `assets/js/main.js` | Edit array `window.RK_FLEET` | Uji filter kategori/kota & ubah durasi hari di `detail.html` |
| Tautan WhatsApp (`wa.me`) | Sudah berfungsi (placeholder) | Nomor WhatsApp bisnis aktif (format `628...`) | `assets/js/translations.js` (`window.RK_CONFIG.whatsappNumber`) | Ganti nomor demo `6281234567890` dengan nomor asli | Klik tombol WhatsApp dan periksa nomor tujuan & pesan awal |
| Google Maps Embed & Link | Sudah berfungsi (lokasi contoh) | Alamat / koordinat kantor asli | `pages/syarat.html`, `assets/js/translations.js` | Ganti query `q=...` pada `<iframe>` dan `<a>` | Buka `pages/syarat.html` dan pastikan pin peta tepat |
| Formulir Simulasi Konfirmasi (`detail.html`) & Kontak (`syarat.html`) | Frontend-only (BELUM mengirim ke server) | Endpoint backend / Formspree / API email | `pages/detail.html`, `pages/syarat.html`, `assets/js/main.js` | Hubungkan event `submit` ke endpoint server atau layanan form pihak ketiga | Uji validasi input; setelah integrasi, pastikan pesan diterima email/dashboard |
| Media Sosial (Instagram, Facebook, TikTok) | Placeholder link | URL akun resmi pelanggan | `pages/syarat.html`, `assets/js/translations.js` | Ganti URL `.demo` dengan akun resmi | Klik tiap link dan pastikan membuka profil yang benar |
| Domain, Hosting & HTTPS/SSL | Butuh layanan eksternal | Domain final & akun hosting | `sitemap.xml`, `robots.txt`, semua file HTML | Unggah folder, aktifkan SSL, ganti domain `rodakencana-demo.example` | Akses domain final dengan `https://` tanpa peringatan sertifikat |
| Google Search Console | Tidak digunakan / belum terhubung | Akun Google & verifikasi domain | Di luar kode website (panel DNS / HTML tag) | Verifikasi domain setelah live lalu kirim `sitemap.xml` | Periksa status indeks di Search Console |
| Google Analytics / GTM / Meta Pixel | Tidak digunakan pada website ini | Measurement ID / Pixel ID resmi | Belum dipasang di HTML | Jika diperlukan pelanggan, tambahkan snippet resmi di `<head>` semua 6 halaman | Verifikasi lewat DebugView / Tag Assistant |
| Database / Login / Payment Gateway / CMS | Tidak termasuk dalam paket Basic | N/A | N/A | Di luar ruang lingkup paket Basic; perlu pengembangan backend terpisah | N/A |
