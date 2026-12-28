# KONFIGURASI_DAN_INTEGRASI — Mori Table

Tabel berikut memetakan seluruh layanan, fitur, dan konfigurasi eksternal yang relevan dengan website statis **Mori Table** (`MORI_TABLE_WEBSITE/`).

| Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi | Cara Menguji |
|-----------------|---------------------|-----------------------------|---------------------------|------------------|--------------|
| Navigasi Multi-Halaman (8 halaman) | SUDAH BERFUNGSI (Statis) | Tidak ada | `index.html`, `pages/*.html` | Siap digunakan langsung | Klik seluruh link header, dropdown `Menu`, submenu halaman, dan footer |
| Sistem Dwibahasa ID / EN | SUDAH BERFUNGSI (Frontend + `localStorage`) | Teks bisnis asli ID & EN | `assets/js/translations.js` | Ganti pasangan nilai `id` dan `en` | Klik `ID` / `EN`, muat ulang, pindah halaman |
| Filter Menu Makanan & Minuman | SUDAH BERFUNGSI (Frontend) | Daftar menu asli | `pages/menu-makanan.html`, `pages/menu-minuman.html`, `assets/js/main.js` | Edit item & atribut `data-cat` | Klik setiap tombol kategori dan cek counter |
| Toggle Suhu Panas / Dingin Minuman | SUDAH BERFUNGSI (Frontend) | Harga panas/dingin aktual | `pages/menu-minuman.html` (`data-hot-price`, `data-iced-price`) | Sesuaikan angka harga per minuman | Klik `Panas` dan `Dingin`, pastikan harga & ukuran berubah |
| Detail Menu & Kalkulator Tambahan | SUDAH BERFUNGSI (Frontend) | Komposisi, alergen, harga add-on | `assets/js/translations.js` (`window.MORI_DISH_DETAILS`) | Edit objek tiap hidangan | Pindah tab hidangan, centang add-on, cek subtotal & link WA |
| Galeri Lightbox (10 foto) | SUDAH BERFUNGSI (Frontend) | 10 foto asli pelanggan | `assets/images/`, `assets/js/translations.js` (`window.MORI_GALLERY`) | Ganti file gambar & caption | Klik foto di `index.html` atau `pages/suasana-area.html`, tekan `ESC`/panah |
| Tautan WhatsApp (CTA & Floating) | BUTUH DATA PELANGGAN | Nomor WhatsApp bisnis aktif (format `628...`) | `assets/js/translations.js` (`MORI_CONFIG.whatsappNumber`) & fallback `href` di 8 file HTML | Ganti nomor demo `6281234567890` | Klik tombol WhatsApp dan pastikan nomor + pesan sesuai |
| Google Maps Embed & Link Arah | BUTUH DATA PELANGGAN | Alamat / koordinat resmi restoran | `index.html` & `pages/fasilitas.html` (`<iframe src="...">`), `assets/js/translations.js` (`MORI_CONFIG.mapsUrl`) | Ganti parameter `q=` atau URL embed dari Google Maps | Buka halaman di browser dan pastikan pin lokasi tepat |
| Media Sosial (Instagram) | BUTUH DATA PELANGGAN | Username/URL akun resmi | 8 file HTML (footer) & `assets/js/translations.js` (`MORI_CONFIG.instagramUrl`) | Ganti `@moritable.jkt` & URL Instagram | Klik tautan footer Instagram |
| Formulir Permintaan Reservasi | FRONTEND-ONLY (Belum terhubung backend) | Layanan pihak ketiga (mis. Formspree/Google Forms) jika ingin kirim email otomatis | `index.html` & `pages/fasilitas.html` (`#demo-reservation-form`), `assets/js/main.js` | Saat ini hanya membuat ringkasan & tombol lanjut ke WhatsApp | Isi form, klik submit, cek ringkasan dan tautan WhatsApp |
| Domain Kustom & HTTPS/SSL | BUTUH AKUN / HOSTING | Domain aktif + DNS + hosting statis | `sitemap.xml`, `robots.txt`, tag `canonical` / `og:url` / `og:image` / JSON-LD | Perbarui `https://moritable.example` ke domain final | Cek `https://domainanda.com` dan `sitemap.xml` |
| Google Search Console | TIDAK AKTIF / BELUM TERHUBUNG | Akun Google milik pemilik bisnis | Di luar kode (verifikasi DNS/HTML tag saat rilis) | Verifikasi domain lalu kirim `sitemap.xml` | Cek status indexing di dasbor Search Console |
| Google Analytics / Meta Pixel / GTM | TIDAK DIGUNAKAN | Tidak dipasang di paket ini | — | Opsional jika pelanggan meminta & menyediakan ID | — |
| Backend / Database / Login / Payment | TIDAK DIGUNAKAN | Tidak termasuk paket Signature Web Basic | — | Di luar ruang lingkup paket | — |
