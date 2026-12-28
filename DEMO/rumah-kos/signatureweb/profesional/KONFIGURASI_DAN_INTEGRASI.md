# Konfigurasi & Integrasi — Kost Pendar

| Layanan / Fitur | Status | Kebutuhan Akun / Data | Lokasi | Langkah Aktivasi | Pengujian |
|---|---|---|---|---|---|
| WhatsApp CTA & Mengambang | Sudah bekerja (nomor demo) | Nomor WA aktif `628...` | 12 HTML (`data-wa-base`) & `assets/js/main.js` | Ganti `6281298765432` | Klik tombol WA & cek draf pesan |
| Google Maps Embed & Link | Sudah bekerja (lokasi contoh) | Alamat / koordinat resmi | `pages/lokasi.html` | Tempel embed map Google Maps | Cek pin & tombol arah |
| Google Fonts CDN | Aktif | Koneksi internet | `<head>` 12 HTML | Opsional hosting lokal di `assets/fonts/` | Cek *Network* status 200 |
| Formulir Konfirmasi Unit | Frontend-Only (Demo) | Formspree / EmailJS / backend | `pages/ketersediaan.html` & `assets/js/main.js` | Hubungkan endpoint jika ingin simpan otomatis | Isi nama + WA → lihat draf WA |
| Google Search Console | Belum terhubung | Akun Google pemilik | Verifikasi DNS / `<head>` | Daftar & kirim `sitemap.xml` | Cek indexing di GSC |
| Analytics / GA4 / Pixel | Tidak digunakan | Measurement ID resmi | `<head>` 12 HTML | Pasang jika diminta + izin privasi | Cek real-time event |
| Payment Gateway / Inventori Real-Time / Admin | Tidak termasuk | Backend & database | Tidak ada di demo statis | Pengembangan tambahan terpisah | — |
