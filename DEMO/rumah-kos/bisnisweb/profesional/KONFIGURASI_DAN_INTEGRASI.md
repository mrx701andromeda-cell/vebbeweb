# Konfigurasi dan Integrasi — Kamar Kawan (D068)

| Layanan / Fitur | Status Implementasi | Data / Akun Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi / Pengujian |
| --- | --- | --- | --- | --- |
| Bilingual ID / EN (`localStorage`) | SUDAH DIKONFIGURASI (frontend) | Terjemahan final pemilik | `assets/js/translations.js`, `assets/js/main.js` (`kamar_kawan_lang`) | Klik tombol `ID / EN` di header, pindah halaman, muat ulang. |
| Tautan WhatsApp (`wa.me`) | SUDAH DIKONFIGURASI (nomor demo) | Nomor WhatsApp bisnis aktif (format `628...`) | `assets/js/utils.js` (`DEMO_WA_PHONE`), tombol `.fab-wa` & `tel:` di 10 HTML | Ganti `6281390806868`, uji klik dari desktop/HP. |
| Peta Google Maps Embed | SUDAH DIKONFIGURASI (koordinat area demo) | Tautan embed lokasi asli | `pages/lokasi-lingkungan.html` (`<iframe class="map-frame" ...>`) | Ambil kode Embed dari Google Maps, ganti atribut `src`. |
| Kalkulator Estimasi Sewa & Deposit | SUDAH DIKONFIGURASI (frontend-only) | Tarif kamar, deposit, diskon, biaya add-on | `assets/js/utils.js` (`estimateRentCost`), `pages/harga-sewa.html` | Ubah opsi kamar/durasi/centang dan cek total & link WA. |
| Galeri Lightbox (6 Foto) | SUDAH DIKONFIGURASI (frontend) | Foto final hunian | `pages/galeri.html`, `assets/images/` | Klik foto, uji panah keyboard & tombol `Esc`. |
| Formulir Permintaan Survei | FRONTEND-ONLY (belum mengirim email otomatis) | Endpoint pihak ketiga (misal Formspree) jika butuh email otomatis | `pages/ketersediaan.html` (`#inquiry-form`), `assets/js/main.js` | Saat ini menghasilkan ringkasan & link WA manual; hubungkan ke backend/layanan form jika ingin email otomatis. |
| Structured Data `LodgingBusiness` | SUDAH DIKONFIGURASI (data demo) | Alamat, telepon, domain final | `index.html` (`<script type="application/ld+json">`) | Validasi dengan Google Rich Results Test setelah domain live. |
| Google Search Console & GA4 | TIDAK DIGUNAKAN / BUTUH AKUN PELANGGAN | Akun Google milik pemilik bisnis | Tambahkan meta verifikasi / script GA4 di `<head>` semua 10 HTML | Pasang ID resmi pemilik setelah publikasi; tidak ada ID palsu di kode ini. |
| Database / Booking Otomatis / Payment | TIDAK TERMASUK DALAM PAKET | Backend server & payment gateway | Tidak tersedia pada website statis ini | Membutuhkan pengembangan lanjutan di luar paket Business Web Professional. |
