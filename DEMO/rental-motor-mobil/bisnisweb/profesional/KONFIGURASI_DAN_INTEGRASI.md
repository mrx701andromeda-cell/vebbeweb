# Konfigurasi & Integrasi — Arah Mobility

| Fitur / Layanan | Status Implementasi | Akun / Data Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi / Catatan |
|---|---|---|---|---|
| Navigasi 10 Halaman & Drawer Mobile | SUDAH DIKONFIGURASI | — | Seluruh 10 HTML, `assets/js/main.js` | Siap pakai langsung di browser |
| Sistem Bilingual ID / EN (`localStorage`) | SUDAH DIKONFIGURASI | Teks resmi ID & EN | `assets/js/translations.js` | Ganti isi teks di kedua objek `id` dan `en` |
| Lightbox Galeri, Filter, Tabs, Slider, Accordion | SUDAH DIKONFIGURASI | Foto & deskripsi final | `assets/js/main.js`, halaman terkait | Siap pakai tanpa dependensi eksternal |
| Tautan WhatsApp (`6281398765432`) | WAJIB DIGANTI | Nomor WA bisnis aktif | Semua 10 HTML (`wa.me/6281398765432`), `assets/js/main.js` (`WA_NUMBER`) | Ganti semua angka nomor demo dengan format `628...` |
| Google Maps Embed | WAJIB DIGANTI | Embed URL lokasi pool asli | `pages/area-layanan.html` (`<div class="map-frame"><iframe>`) | Salin URL `src` dari Google Maps → Sematkan Peta |
| Formulir Permintaan Unit | FRONTEND-ONLY (BELUM AKTIF KE SERVER) | Formspree / Web3Forms / Backend API | `pages/area-layanan.html` (`#am-inquiry-form`), `assets/js/main.js` | Saat ini hanya menampilkan ringkasan demo di layar |
| Domain Final, Canonical, Sitemap & Robots | WAJIB DIGANTI | Domain HTTPS produksi | Semua 10 HTML, `sitemap.xml`, `robots.txt` | Ganti `https://GANTI_DENGAN_DOMAIN_FINAL` |
| Google Analytics / Pixel / Search Console | TIDAK DIGUNAKAN | Akun milik pelanggan | — | Belum disematkan ID fiktif |
| Payment Gateway / Booking Otomatis / Database | TIDAK TERMASUK | Pengembangan lanjutan | — | Di luar paket Business Web Professional |
