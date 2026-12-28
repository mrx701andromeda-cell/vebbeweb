# KONFIGURASI & INTEGRASI — KIRANA LODGING (D063)

| Layanan / Fitur | Status Implementasi | Data / Akun Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Navigasi Multi-page (10 HTML) | Aktif (Bekerja) | Tidak ada | `index.html` & `pages/*.html` | Siap pakai | Klik seluruh 10 menu desktop & mobile |
| Sistem Bilingual ID / EN | Aktif (Frontend) | Teks final ID & EN | `assets/js/translations.js` | Edit kamus `id` dan `en` | Klik `ID`/`EN`, reload & pindah halaman |
| Galeri & Lightbox (14 foto) | Aktif (Frontend) | 14 foto final properti | `assets/images/` & `pages/galeri.html` | Ganti file gambar & alt text | Buka `galeri.html`, filter & klik foto |
| Filter Kamar, Paket, Aktivitas | Aktif (Frontend) | Data kategori final | `pages/kamar.html`, `paket.html`, `pengalaman.html` | Edit atribut `data-category` | Klik tiap tombol filter |
| Tab Detail Kamar & `?room=` | Aktif (Frontend) | Data 4 kamar final | `assets/js/translations.js` (`KIRANA_ROOMS`) | Edit spesifikasi & tarif | Klik tiap tab & buka `?room=executive-suite` |
| Slider Testimoni & FAQ Akordeon | Aktif (Frontend) | Ulasan & FAQ asli | `index.html`, `pages/penawaran.html`, `translations.js` | Ganti teks contoh | Klik tombol prev/next & pertanyaan FAQ |
| Tombol Salin Kode Promo | Aktif (Frontend) | Kode promo aktif | `pages/penawaran.html` (`data-copy-code`) | Ubah atribut `data-copy-code` | Klik tombol Salin & cek toast |
| Tautan WhatsApp (`wa.me`) | Frontend (Data Demo) | Nomor WhatsApp Bisnis resmi | `assets/js/translations.js` (`whatsappNumber`) & semua HTML | Ganti `6281234567890` | Klik FAB WA & periksa nomor tujuan |
| Google Maps Embed | Frontend (Alamat Demo) | Koordinat / URL alamat resmi | `index.html` (`iframe` Maps) | Ganti parameter `q=` pada `src` iframe | Cek pin lokasi pada peta |
| Formulir Cek Ketersediaan & Detail | Frontend-Only (Simulasi) | Endpoint form / Formspree / Backend | `index.html` & `pages/detail-kamar.html` | Tambahkan integrasi pihak ketiga jika butuh email otomatis | Submit form dan periksa ringkasan WA |
| Google Search Console & Sitemap | Butuh Akun Pemilik | Akun GSC + domain final | `sitemap.xml`, `robots.txt` | Verifikasi domain & kirim sitemap | Cek status indeksasi di GSC |
| Google Analytics 4 / Meta Pixel | Tidak Digunakan | Measurement ID / Pixel ID | Belum dipasang | Sisipkan skrip resmi di `<head>` bila diminta | Uji di Tag Assistant / Realtime |
| Booking Engine & Payment Gateway | Tidak Termasuk | Sistem eksternal berbayar | Tidak tersedia | Pengembangan tambahan di luar paket | — |
