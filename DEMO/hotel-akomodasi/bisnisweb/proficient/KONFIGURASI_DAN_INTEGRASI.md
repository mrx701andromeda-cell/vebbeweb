# Konfigurasi dan Integrasi Eksternal — Morae Residence

Tabel berikut membedakan fitur yang **sudah bekerja langsung**, fitur **frontend-only**, serta fitur yang **memerlukan akun/layanan pihak ketiga**.

| Nama Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Pengalih Bahasa ID / EN (`localStorage`) | SUDAH BEKERJA | Tidak ada | `assets/js/translations.js` & `assets/js/main.js` | Aktif otomatis, default `id` | Klik tombol `ID` / `EN`, lalu pindah halaman dan reload browser |
| Galeri Interaktif Lightbox | SUDAH BEKERJA | 12 file foto di `assets/images/` | `index.html`, `pages/fasilitas.html`, `assets/js/main.js` | Aktif otomatis | Klik foto galeri, coba panah kiri/kanan, tombol Tutup, dan `Escape` |
| FAQ Accordion, Filter Kamar, Switcher Detail & Tab Menu | SUDAH BEKERJA | Data kamar & menu di `translations.js` | `assets/js/main.js` & `assets/js/translations.js` | Aktif otomatis | Uji klik seluruh tab dan accordion pada desktop & mobile |
| Tombol WhatsApp (`wa.me`) | SUDAH DIKONFIGURASI (nomor demo) | Nomor WhatsApp bisnis aktif | `assets/js/translations.js` (`MORAE_CONFIG.whatsappNumber`) & semua HTML | Ganti `6281234567890` dengan nomor asli | Klik tombol WA, pastikan aplikasi WhatsApp membuka nomor & pesan yang tepat |
| Peta Google Maps Embed | SUDAH DIKONFIGURASI (lokasi demo) | URL embed Google Maps lokasi properti | `pages/pengalaman.html` (`iframe[src]`) | Ambil kode semat dari Google Maps dan tempel ke `src` | Buka `pages/pengalaman.html`, pastikan peta tampil dan pin akurat |
| Formulir Pertanyaan Kamar & Kontak | FRONTEND-ONLY (BELUM mengirim server otomatis) | Endpoint email/form pihak ketiga bila ingin pengiriman otomatis (mis. Formspree, Getform, atau backend khusus) | `pages/detail-kamar.html`, `pages/pengalaman.html`, `assets/js/main.js` | Saat ini memvalidasi input dan membuka ringkasan ke WhatsApp. Untuk kirim email otomatis, sambungkan atribut `action` ke layanan pihak ketiga di luar paket | Isi formulir, tekan kirim, pastikan validasi & tombol WA muncul |
| Google Fonts (`Bricolage Grotesque` & `Plus Jakarta Sans`) | SUDAH DIKONFIGURASI (CDN publik) | Koneksi internet pengunjung | `<head>` di 8 file HTML | Aktif otomatis; fallback font sistem aktif bila offline | Periksa tab Network di DevTools browser |
| Tailwind CSS via CDN | SUDAH DIKONFIGURASI (CDN publik) | Koneksi internet pengunjung | `<head>` di 8 file HTML | Aktif otomatis; `assets/css/style.css` menjaga layout tetap rapi bila offline | Muat halaman di browser |
| Google Search Console | BUTUH AKUN PELANGGAN | Akun Google pemilik domain | Hosting / DNS & `sitemap.xml` | Verifikasi domain di Search Console lalu kirim `https://domainanda/sitemap.xml` | Cek status verifikasi & pembacaan sitemap di panel Search Console |
| Google Analytics 4 / Tag Manager / Meta Pixel | TIDAK DIGUNAKAN | Measurement ID / Pixel ID resmi | Belum dipasang | Tambahkan snippet di `<head>` bila diminta pemilik | Periksa event real-time di dashboard analytics |
| Booking Engine Otomatis, Payment Gateway, CMS, Admin & Database | TIDAK DIGUNAKAN / TIDAK TERMASUK | Layanan backend & akun payment gateway | Tidak ada | Di luar ruang lingkup paket *Business Web Proficient* (tersedia sebagai pengembangan tambahan) | — |
