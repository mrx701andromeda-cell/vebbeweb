# KONFIGURASI DAN INTEGRASI — Kinetik Rental (D052)

Tabel berikut membedakan secara jujur fitur yang sudah berjalan penuh di browser (frontend-only), fitur yang memakai tautan layanan eksternal dengan data demo, serta fitur yang **belum aktif / tidak termasuk** dalam paket statis ini.

| Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Navigasi 8 Halaman & Mobile Drawer** | SUDAH BERFUNGSI (Frontend) | Tidak ada | Semua file HTML & `assets/js/main.js` | Langsung aktif | Klik semua menu di desktop & mobile (<1180px) |
| **Vertical Storytelling Rail** | SUDAH BERFUNGSI (Frontend) | Tidak ada | `index.html`, `assets/css/style.css`, `assets/js/main.js` | Langsung aktif pada layar ≥1240px | Scroll `index.html` dari Bab 01 hingga 06 |
| **Bilingual ID / EN (`localStorage`)** | SUDAH BERFUNGSI (Frontend) | Terjemahan final bisnis pelanggan | `assets/js/translations.js` | Edit pasangan `id` & `en` | Klik ID/EN, pindah halaman, muat ulang browser |
| **Filter Katalog Mobil** | SUDAH BERFUNGSI (Frontend) | Data 6 unit mobil asli | `assets/js/translations.js` (`window.KINETIK_FLEET`) | Ganti spesifikasi/harga unit | Klik filter Sedan/SUV/MPV/Elektrik & mode layanan di `pages/katalog.html` |
| **Galeri 12 Foto & Lightbox** | SUDAH BERFUNGSI (Frontend) | 12 file foto `.webp` milik pelanggan | `assets/images/` & `window.KINETIK_GALLERY` di `assets/js/translations.js` | Ganti file `.webp` dengan nama sama atau update array | Klik foto di `index.html` / `pages/katalog.html`, uji tombol Next/Prev/Esc |
| **Detail Kendaraan & Kalkulator Estimasi** | SUDAH BERFUNGSI (Frontend-Only) | Tarif harian/mingguan/bulanan asli | `pages/detail-kendaraan.html` & `assets/js/main.js` | Edit angka tarif di `KINETIK_FLEET` | Ganti unit, durasi, layanan, zona -> cek total & tautan WA |
| **FAQ Accordion** | SUDAH BERFUNGSI (Frontend) | Pertanyaan & jawaban resmi | `assets/js/translations.js` (`guide.faqs`) | Edit array `faqs` ID & EN | Klik tiap pertanyaan di `pages/panduan-penyewaan.html` |
| **Tombol WhatsApp (`wa.me`)** | BUTUH DATA ASLI (Demo Aktif) | Nomor WhatsApp bisnis aktif (format `628...`) | `assets/js/translations.js` (`KINETIK_CONFIG.whatsappNumber`) & fallback `href` di 8 file HTML | Ganti `6281200000520` dengan nomor asli | Klik tombol WA -> pastikan membuka chat nomor yang benar dengan pesan terisi |
| **Formulir Cek Ketersediaan** | FRONTEND-ONLY (Belum kirim email/database) | Opsional: layanan form pihak ketiga (Formspree/Web3Forms) jika ingin email otomatis | `pages/panduan-penyewaan.html` (`#inquiry-form`) & `assets/js/main.js` | Saat ini mengarahkan ringkasan ke WhatsApp; untuk email otomatis perlu endpoint pihak ketiga | Isi form, klik submit -> cek validasi & tombol WhatsApp muncul |
| **Google Maps Embed & Link** | BUTUH DATA ASLI (Demo Aktif) | Koordinat / alamat pool asli | `pages/antar-jemput.html`, `pages/panduan-penyewaan.html`, `assets/js/translations.js` | Ganti `-6.2305,106.8095` dengan koordinat asli | Buka halaman Antar-Jemput & Panduan, periksa pin peta |
| **Media Sosial (IG / TikTok / LinkedIn)** | BUTUH DATA ASLI (Demo Aktif) | URL akun media sosial resmi | Footer di 8 file HTML, `pages/panduan-penyewaan.html`, `assets/js/translations.js` | Ganti URL `.demo` dengan akun resmi | Klik tautan sosial di footer & halaman Panduan |
| **Google Fonts CDN** | AKTIF EKSTERNAL | Koneksi internet saat membuka situs | `<link>` di `<head>` 8 file HTML | Jika ingin 100% offline, hosting font lokal di `assets/fonts/` | Periksa font tampil di browser DevTools -> Network |
| **Google Search Console** | BELUM TERHUBUNG | Akun Google pemilik domain final | Hosting / DNS & `sitemap.xml` | Verifikasi domain setelah live, kirim `sitemap.xml` | Cek status indexing di Search Console |
| **Google Analytics 4 / Meta Pixel** | TIDAK DIGUNAKAN | Tidak dipasang di paket ini | — | Jika dibutuhkan, pasang snippet resmi sebelum `</head>` | Tidak berlaku |
| **Booking Otomatis / Database / Payment Gateway / Login** | TIDAK TERMASUK | — | — | Membutuhkan pengembangan backend terpisah di luar paket statis | Tidak berlaku |
