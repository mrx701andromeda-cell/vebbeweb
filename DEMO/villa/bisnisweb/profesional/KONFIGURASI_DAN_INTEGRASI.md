# Konfigurasi dan Integrasi — Awan Teduh Villa (D066)

| Layanan / Fitur | Status | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi & Pengujian |
|---|---|---|---|---|
| Navigasi Multi-Halaman (10 HTML) | SUDAH DIKONFIGURASI | Tidak ada | `index.html`, `pages/*.html` | Buka semua link menu desktop & mobile, pastikan tidak ada 404. |
| Pengalih Bahasa ID / EN | SUDAH DIKONFIGURASI | Teks bisnis final ID & EN | `assets/js/translations.js` | Klik `EN` lalu pindah halaman; pastikan bahasa tetap `EN`. |
| Filter, Tabs, Slider, Accordion, Lightbox | SUDAH DIKONFIGURASI | Tidak ada | `assets/js/main.js` | Uji klik setiap filter, tab denah, panah slider, FAQ, dan foto galeri. |
| Tautan WhatsApp (`wa.me`) | WAJIB DIGANTI | Nomor WA bisnis format internasional (`628...`) | `assets/js/main.js` (`WA_NUMBER`) & semua HTML (`https://wa.me/6281234567890`) | Ganti nomor demo, klik tombol WhatsApp dan cek pesan awal. |
| Formulir Pertanyaan (`#at-inquiry-form`) | FRONTEND-ONLY (BELUM KIRIM KE SERVER) | Endpoint Formspree / Web3Forms / backend jika ingin email otomatis | `pages/lokasi-atraksi.html` & `assets/js/main.js` | Saat ini merangkai pesan ke WhatsApp; hubungkan endpoint server bila butuh penyimpanan. |
| Peta Lokasi (`<iframe>`) | WAJIB DIGANTI | Koordinat / URL embed Google Maps lokasi asli | `pages/lokasi-atraksi.html` (`class="map-frame"`) | Ganti `src` iframe dengan embed Google Maps asli lalu cek tampilannya. |
| Domain, Canonical, Sitemap, Robots | WAJIB DIGANTI | Domain final HTTPS (mis. `https://namavilla.com`) | Semua 10 HTML, `sitemap.xml`, `robots.txt` | Ganti `GANTI_DENGAN_DOMAIN_FINAL` di semua file tersebut. |
| Google Fonts (`Bodoni Moda` & `Manrope`) | SUDAH DIKONFIGURASI | Koneksi internet pengunjung | `<head>` pada 10 HTML | Periksa di tab Network browser bahwa stylesheet font termuat 200 OK. |
| Google Analytics / GTM / Meta Pixel | TIDAK DIGUNAKAN | Measurement ID asli (jika diminta) | Tidak terpasang | Tambahkan script resmi hanya setelah pemilik menyetujui & menyediakan ID. |
| Booking Engine / Payment Gateway / Database | TIDAK TERMASUK | Layanan pihak ketiga terpisah | Tidak ada | Di luar cakupan paket Business Web Professional. |
