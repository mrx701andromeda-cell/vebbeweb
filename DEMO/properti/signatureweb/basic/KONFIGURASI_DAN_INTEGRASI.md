# Konfigurasi dan Integrasi — Akar Hunian (D079)

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Pengalih Bahasa ID / EN | Sudah Bekerja (Frontend) | Tidak ada | `assets/js/translations.js` (`window.AKAR_I18N`) & `assets/js/main.js` | Edit teks ID/EN sesuai data klien | Klik ID/EN di header, pindah halaman, muat ulang |
| Filter Katalog Properti | Sudah Bekerja (Frontend) | Data listing asli klien | `pages/katalog-properti.html` & `assets/js/translations.js` | Sesuaikan `data-category`, `data-location`, `data-price`, dan objek `AKAR_PROPERTIES` | Uji tab tipe, lokasi, cari kata kunci, urut harga, Reset |
| Detail Properti Dinamis (`?id=`) | Sudah Bekerja (Frontend) | Spesifikasi & legalitas asli | `pages/detail-properti.html` & `window.AKAR_PROPERTIES` | Perbarui deskripsi, highlight, dan spesifikasi di `translations.js` | Klik tiap listing di beranda/katalog |
| Diagram Denah & Perbandingan Unit | Sudah Bekerja (Frontend) | Dimensi/denah final klien | `pages/tipe-unit-denah.html` & `window.AKAR_FLOORPLANS` | Sesuaikan koordinat ruang SVG dan nilai luas/harga | Pindah tab tipe & centang kotak perbandingan |
| Simulasi KPR Indikatif | Sudah Bekerja (Frontend) | Suku bunga acuan bank (opsional) | `pages/skema-pembelian.html` & `assets/js/main.js` | Ubah nilai awal `value`/`min`/`max` bila diperlukan | Geser slider DP, bunga, dan tenor |
| Galeri Lightbox | Sudah Bekerja (Frontend) | Foto asli berlisensi (maks. 10) | `assets/images/` & atribut `data-lightbox-trigger` | Ganti file foto dengan nama sama atau perbarui `src` & `data-lb-src` | Klik foto, coba panah kiri/kanan & `Esc` |
| Tautan WhatsApp (`wa.me`) | Demo (Nomor Placeholder) | Nomor WhatsApp bisnis aktif | `window.AKAR_CONFIG.whatsappNumber` & link `https://wa.me/6281200000790` di HTML | Ganti `6281200000790` dengan nomor asli format internasional | Klik tombol WA & pastikan membuka chat yang benar |
| Peta Lokasi (`iframe`) | Demo (Koordinat Contoh) | Koordinat / embed Google Maps resmi | `index.html`, `pages/fasilitas-lingkungan.html`, & `window.AKAR_CONFIG` | Ganti URL `src` iframe & link `https://maps.google.com/?q=...` | Buka halaman dan klik "Buka di Google Maps" |
| Formulir Konsultasi | Frontend-Only (BELUM Mengirim Server) | Formspree / Web3Forms / endpoint backend | `index.html` (`#consult-form`) & `assets/js/main.js` | Hubungkan `action` form ke layanan pihak ketiga atau API backend | Kirim form & pastikan pesan validasi tampil jelas |
| Google Fonts (`Outfit`, `Source Sans 3`) | Aktif via CDN | Koneksi internet | `<link href="https://fonts.googleapis.com/...">` di semua 8 HTML | Opsional: unduh font ke `assets/fonts/` untuk self-hosting | Buka DevTools → Network → filter Font |
| Google Search Console | Belum Dikonfigurasi | Akun Google & domain final | `sitemap.xml`, `robots.txt`, tag canonical di 8 HTML | Ganti `https://akarhunian.example/` ke domain final lalu kirim sitemap | Periksa status verifikasi di Search Console |
| Google Analytics / GTM / Meta Pixel | Tidak Digunakan | — | — | Tidak dipasang dalam paket demo ini | — |
| Database / Login / Booking Otomatis / Payment | Tidak Termasuk Paket | Pengembangan lanjutan / backend | — | Di luar ruang lingkup Signature Web Basic | — |
