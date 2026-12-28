# KONFIGURASI DAN INTEGRASI — LOKA PULIH (D108)

| Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi / Catatan | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi Multi-page (12 halaman) | SUDAH BEKERJA | — | Semua 12 file HTML | Path relatif aktif tanpa server khusus | Klik seluruh menu desktop, mobile & footer |
| Pengalih Bahasa ID / EN (`localStorage`) | SUDAH BEKERJA | Copy bisnis asli ID & EN | `assets/js/translations.js`, `assets/js/main.js` | Edit kamus `id` dan `en` | Ganti bahasa, pindah halaman, muat ulang |
| Filter Treatment & Galeri | SUDAH BEKERJA | Kategori layanan & foto | `pages/treatment.html`, `pages/galeri.html`, `assets/js/main.js` | Pastikan atribut `data-category` cocok | Klik tiap tombol kategori |
| Lightbox Galeri (18 foto) | SUDAH BEKERJA | 18 file `.webp` asli | `pages/galeri.html`, `assets/js/main.js` | Dukungan keyboard (`Esc`, panah kiri/kanan) | Klik foto, geser prev/next, tekan `Esc` |
| Tab Detail Treatment | SUDAH BEKERJA | Konten per layanan | `pages/detail-treatment.html`, `assets/js/main.js` | — | Klik 4 tab layanan |
| Testimonial Slider & FAQ Accordion | SUDAH BEKERJA | Ulasan berizin & FAQ asli | `index.html`, `pages/testimoni.html`, `assets/js/main.js` | Mendukung swipe layar sentuh | Klik panah slider & baris FAQ |
| Tombol WhatsApp (`wa.me`) | FRONTEND-ONLY (NOMOR DEMO) | Nomor WhatsApp bisnis aktif | `assets/js/main.js` (`WA_NUMBER`), 12 HTML footer, `index.html`, `pages/promo.html` | Ganti `6281234567890` dengan nomor asli | Klik tombol WhatsApp |
| Peta Google Maps | EMBED AKTIF (LOKASI DEMO) | Alamat / embed URL Google Maps | `pages/testimoni.html` (`class="map-frame"`), footer 12 HTML | Ganti `src` iframe dari Google Maps Share → Embed | Muat halaman Testimoni & cek pin lokasi |
| Formulir Permintaan Reservasi | **BELUM AKTIF (SIMULASI FRONTEND)** | Endpoint backend / Formspree / email API | `pages/testimoni.html`, `assets/js/main.js` | Saat ini hanya memvalidasi dan membuat ringkasan pesan ke WhatsApp; **tidak** mengirim ke database | Isi form & cek ringkasan |
| Pembelian Online Gift Voucher / Payment Gateway | **TIDAK DIGUNAKAN / TIDAK TERMASUK** | Akun payment gateway & backend | — | Di luar ruang lingkup paket statis; gunakan konfirmasi manual WhatsApp | — |
| Google Analytics / Meta Pixel / GTM | **TIDAK DIGUNAKAN** | ID Pengukuran pemilik bisnis | — | Tambahkan manual jika diminta pelanggan | — |
| Database / Login / Admin Dashboard / CMS | **TIDAK DIGUNAKAN / TIDAK TERMASUK** | Server & backend | — | Tidak termasuk dalam paket Signature Web Professional statis | — |
