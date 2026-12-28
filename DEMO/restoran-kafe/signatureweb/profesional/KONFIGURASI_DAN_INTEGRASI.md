# Konfigurasi & Integrasi — Piring Pertama (D098)

| Fitur / Layanan | Status | Data / Akun Dibutuhkan | Lokasi Konfigurasi | Catatan |
|---|---|---|---|---|
| Navigasi, Filter, Tab, Slider, FAQ, Lightbox | Sudah bekerja (Frontend) | Tidak ada | `assets/js/main.js` | Siap dipakai offline/online |
| Dwibahasa ID / EN | Sudah bekerja (Frontend) | Tidak ada | `assets/js/translations.js` | Tersimpan di `localStorage` kunci `piring_lang` |
| Kalkulator Add-on Detail Menu | Sudah bekerja (Frontend) | Harga asli tiap menu & add-on | `DISH_DATA` di `assets/js/main.js` & `pages/detail-menu.html` | 6 hidangan utama |
| Tombol WhatsApp & Ringkasan Reservasi | Frontend-only + tautan `wa.me` | Nomor WA bisnis resmi | `WA_NUMBER` di `assets/js/main.js` & HTML | Belum menyimpan ke database |
| Google Maps Embed | Demo aktif | Koordinat restoran final | `pages/reservasi.html` (`-6.2778,106.8098`) | Ganti URL embed & tautan |
| Database / Reservasi Otomatis / Payment Gateway | Tidak digunakan | Backend & akun penyedia | Tidak termasuk paket ini | Butuh pengembangan tambahan |
| Google Analytics / Meta Pixel | Tidak digunakan | ID pengukuran pemilik | Belum dipasang | Opsional bila pemilik menyediakan ID |
