# Konfigurasi & Integrasi — Ruang Hening (D048)

| Fitur / Layanan | Status Implementasi | Lokasi Konfigurasi | Tindakan Diperlukan |
|---|---|---|---|
| Bahasa ID / EN (`localStorage`) | Sudah berjalan | `assets/js/translations.js` | Sesuaikan teks ID/EN dengan konten bisnis asli |
| Tautan WhatsApp (`wa.me`) | Berjalan (nomor contoh) | `window.RH_CONFIG.whatsappNumber` & HTML fallback | Ganti `6281200000048` dengan nomor resmi |
| Google Maps Embed | Berjalan (koordinat contoh) | `pages/paket.html` (`GOOGLE_MAPS_EMBED_DEMO`) | Ganti `src` iframe & tombol Google Maps |
| Formulir Reservasi Demo | Frontend-only (tanpa server) | `pages/detail-treatment.html` & `assets/js/main.js` | Hubungkan ke Formspree/backend bila ingin auto-submit |
| Analytics / Search Console | Belum dipasang | `<head>` tiap halaman HTML | Tambahkan tag GA4 / verifikasi GSC setelah domain aktif |
| Database / Booking Otomatis / Payment | Tidak termasuk paket Basic | — | Di luar cakupan paket Business Web Basic |
