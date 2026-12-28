# Konfigurasi dan Integrasi — Kolektif Rupa (D045)

Tabel berikut memetakan status aktual setiap fitur dan kebutuhan integrasi eksternal pada paket statis Kolektif Rupa.

| Komponen / Fitur | Lokasi File | Status Saat Ini | Tindakan Sebelum Publikasi |
|---|---|---|---|
| Navigasi 6 halaman & drawer seluler | Semua 6 file `.html`, `assets/js/main.js` | **Aktif (Frontend)** | Siap pakai; pastikan urutan menu sesuai kebutuhan klien. |
| Pengalih bahasa ID / EN (`rupa_lang`) | `assets/js/translations.js`, `assets/js/main.js` | **Aktif (Frontend)** | Perbarui isi teks ID & EN agar konsisten dengan produk asli. |
| Filter kategori katalog + query `?kat=` | `pages/katalog-produk.html`, `assets/js/main.js` | **Aktif (Frontend)** | Sesuaikan `data-category` bila struktur kategori diubah. |
| Pemilih varian produk (warna/ukuran/SKU) | `pages/detail-produk.html`, `assets/js/main.js` | **Aktif (Frontend — Data Demo)** | Sesuaikan peta harga, dimensi, dan foto pada `initDetailVariants()`. |
| Pratinjau palet warna studio | `pages/koleksi-varian.html`, `assets/js/main.js` | **Aktif (Frontend)** | Perbarui kode hex dan teks kombinasi jika palet brand berubah. |
| Accordion panduan material & perawatan | `pages/detail-produk.html`, `assets/js/main.js` | **Aktif (Frontend)** | Perbarui isi teks sesuai karakteristik material asli. |
| Tautan & tombol WhatsApp | Semua 6 `.html`, `translations.js`, `main.js` | **Placeholder Demo (`6281200004500`)** | Ganti nomor WhatsApp di HTML, `common.waHref`, dan `initDetailVariants()`. |
| Google Maps Showroom (Bandung) | `index.html`, `pages/koleksi-varian.html` | **Embed Demo** | Ganti URL `src` iframe & link `Buka di Google Maps` ke titik resmi klien. |
| Formulir permintaan katalog (`#catalog-form`) | `pages/koleksi-varian.html`, `assets/js/main.js` | **Simulasi Demo (Frontend Only)** | Sambungkan ke Formspree, Web3Forms, atau backend klien jika perlu pengiriman nyata. |
| Media sosial (Instagram, Pinterest, TikTok) | Semua 6 `.html` (footer) | **Placeholder Demo** | Ganti URL akun `.demo` dengan akun resmi brand. |
| Domain kanonikal, OG, Twitter, JSON-LD, `sitemap.xml`, `robots.txt` | Semua 6 `.html`, `sitemap.xml`, `robots.txt` | **Placeholder Demo (`https://kolektifrupa-demo.id/`)** | Ganti domain mengikuti kode verbatim di `README_PANDUAN_PENGGANTIAN.md`. |
| Keranjang Belanja / E-Commerce / Payment Gateway | — | **Tidak Digunakan** | Tidak termasuk pada paket Business Web Basic. |
| Database / CMS / Login Pengguna | — | **Tidak Digunakan** | Tidak termasuk pada paket Business Web Basic. |
| Google Analytics / Tag Manager / Search Console | — | **Tidak Digunakan** | Opsional: pasang setelah akun dan Measurement ID klien tersedia. |
