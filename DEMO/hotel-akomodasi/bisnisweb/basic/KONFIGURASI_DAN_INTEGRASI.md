# KONFIGURASI DAN INTEGRASI — Avara Boutique

Tabel berikut merinci seluruh layanan, fitur interaktif, serta konfigurasi eksternal pada website statis **Avara Boutique**.

| Nama Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi Multi-halaman & Drawer Mobile | **SUDAH BERFUNGSI (Frontend)** | Tidak ada | Semua 6 file HTML & `assets/js/main.js` | Langsung aktif | Klik semua menu di desktop & HP, cek penanda aktif |
| Bilingual ID / EN + `localStorage` | **SUDAH BERFUNGSI (Frontend)** | Teks terjemahan resmi pelanggan | `assets/js/translations.js` | Perbarui nilai di objek `id` dan `en` | Klik `EN`, pindah halaman, reload, pastikan tetap `EN` |
| Filter Kamar & Switcher Detail Kamar | **SUDAH BERFUNGSI (Frontend)** | Data kamar asli | `window.AVARA_ROOMS` di `assets/js/translations.js` | Edit data array kamar | Klik tab filter di `pages/tipe-kamar.html` & buka `detail-kamar.html?room=signature` |
| Filter Menu Senja Dining | **SUDAH BERFUNGSI (Frontend)** | Daftar menu & harga asli | `window.AVARA_MENU` di `assets/js/translations.js` | Edit data array menu | Klik tab Sarapan / Hidangan Utama / Minuman di `pages/restoran-dining.html` |
| Accordion Kebijakan Menginap | **SUDAH BERFUNGSI (Frontend)** | Kebijakan hotel resmi | `pages/detail-kamar.html` & `assets/js/translations.js` | Edit teks kebijakan | Klik judul kebijakan untuk membuka/menutup |
| Tombol WhatsApp (`wa.me`) | **FRONTEND-ONLY (Data Demo)** | Nomor WhatsApp bisnis aktif (format `628...`) | `window.AVARA_CONFIG.whatsappNumber` di `assets/js/translations.js` + atribut `href` di 6 HTML | Ganti nomor demo `6281234567890` | Klik tombol WhatsApp, pastikan pesan & nomor tujuan benar |
| Formulir Pertanyaan Reservasi | **FRONTEND-ONLY (Simulasi — Belum Ada Backend)** | Endpoint form pihak ketiga (mis. Formspree/backend) jika ingin email otomatis | `pages/detail-kamar.html` (`#reservation-inquiry-form`) & `assets/js/main.js` | Saat ini menghasilkan ringkasan & tautan WhatsApp; sambungkan ke server/API bila diperlukan | Uji submit kosong (muncul error validasi), lalu isi valid dan pastikan ringkasan tampil |
| Google Maps Embed & Link Lokasi | **AKTIF (Alamat Demo)** | Alamat & URL embed Google Maps resmi | `pages/tentang.html` (`<iframe>` & tombol Maps) + `window.AVARA_CONFIG.mapsUrl` | Salin embed map dari Google Maps bisnis asli | Pastikan peta memuat lokasi benar & tombol membuka tab baru |
| Tautan Media Sosial | **FRONTEND-ONLY (Akun Demo)** | URL Instagram, Facebook, TikTok resmi | Footer 6 file HTML & `assets/js/translations.js` | Ganti `avaraboutique.demo` dengan akun asli | Klik tautan sosial media dari footer |
| Google Fonts | **AKTIF (CDN Eksternal)** | Koneksi internet pengunjung | `<link href="https://fonts.googleapis.com/...">` di ke-6 HTML | Tidak perlu akun | Periksa tab Network/Font di browser |
| Sitemap XML & Robots.txt | **SIAP PAKAI (Domain Placeholder)** | Domain final pelanggan | `sitemap.xml` & `robots.txt` | Ganti `https://www.avaraboutique.example` dengan domain final | Buka `/sitemap.xml` dan `/robots.txt` setelah hosting aktif |
| Google Search Console | **BELUM TERHUBUNG (Butuh Akun Pemilik)** | Akun Google & akses DNS/hosting | Di luar file ZIP (verifikasi domain/HTML) | Verifikasi domain di Search Console & kirim `sitemap.xml` | Cek status properti terverifikasi & indeks |
| Google Analytics 4 / Meta Pixel | **TIDAK DIGUNAKAN** | ID Pengukuran resmi (jika diminta) | Tidak dipasang di file saat ini | Opsional — tambahkan snippet hanya jika pelanggan memberikan ID | Cek event real-time di dashboard analytics |
| Sistem Booking Otomatis / Payment Gateway / Database / CMS / Login | **TIDAK TERMASUK DALAM PAKET** | Layanan backend/API eksternal & upgrade paket | Tidak dibuat pada website ini | Hubungi tim VEBBEWEB jika butuh upgrade paket | N/A |
