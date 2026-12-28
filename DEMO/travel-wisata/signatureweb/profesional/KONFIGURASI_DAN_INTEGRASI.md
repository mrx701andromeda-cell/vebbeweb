# Konfigurasi & Integrasi — Rute Cerita

Tabel berikut merinci seluruh konfigurasi eksternal yang berhubungan dengan website statis `Rute_Cerita_WEBSITE/`.

| Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Tombol WhatsApp Mengambang & CTA | **Sudah Bekerja (nomor demo)** | Nomor WhatsApp bisnis aktif (format `628...`) | Semua 12 HTML (`data-wa-base`) & `assets/js/main.js` | Ganti `6281234567890` dengan nomor asli | Klik tombol WA, pastikan membuka chat dengan pesan awal yang sesuai bahasa |
| Google Maps Embed & Link | **Sudah Bekerja (lokasi contoh)** | Alamat/koordinat resmi kantor | `pages/privat-grup.html` (`iframe` & `<a>`) | Salin kode *Embed a map* dari Google Maps | Buka `pages/privat-grup.html`, periksa titik pin & tombol *Buka di Google Maps* |
| Google Fonts CDN | **Aktif** | Koneksi internet saat dibuka | `<head>` seluruh 12 HTML | Opsional: unduh font lokal ke `assets/fonts/` bila butuh offline penuh | Cek tab *Network* browser untuk status 200 |
| Formulir Privat & Grup | **Frontend-Only (Demo)** | Layanan penerima form (mis. Formspree, EmailJS, atau backend) | `pages/privat-grup.html` & `assets/js/main.js` (`initDemoForms`) | Untuk otomatis kirim email/DB, sambungkan endpoint API sesuai kesepakatan tambahan | Isi nama, email, no. HP → lihat ringkasan validasi & tombol lanjut WA |
| Google Search Console | **Belum Terhubung** | Akun Google pemilik domain | DNS / meta verifikasi di `<head>` `index.html` | Verifikasi properti domain & kirim `sitemap.xml` setelah online | Cek status verifikasi dan cakupan halaman di GSC |
| Google Analytics 4 / Tag Manager / Meta Pixel | **Tidak Digunakan** | Measurement ID resmi klien | `<head>` seluruh 12 HTML (jika diaktifkan nanti) | Tempel snippet resmi setelah ada persetujuan privasi | Verifikasi event real-time di dashboard analytics |
| Payment Gateway / Booking Otomatis / Database / Login | **Tidak Termasuk** | Sistem backend & penyedia payment | Tidak tersedia di paket statis ini | Memerlukan pengembangan lanjutan di luar spesifikasi paket | — |
