# Dokumentasi Teknis — Arunika Supply (D057)

Dokumen ini menjelaskan arsitektur teknis aktual dari website statis **Arunika Supply** agar mudah dirawat oleh pemilik maupun pengembang.

## 1. Peta Struktur & Fungsi Halaman
| File | Peran Halaman | Fitur Utama |
|---|---|---|
| `index.html` | Beranda Brand | Hero monograf full-bleed, ringkasan katalog, sorotan 2 objek, matriks 4 kategori, filosofi material, strip promo demo, catatan kolektor demo. |
| `pages/tentang.html` | Tentang Brand | Narasi brand, 4 tahap kurasi produksi, plate detail `PL.12`, strip komitmen transparansi. |
| `pages/kategori.html` | Kategori Produk | 4 kartu indeks kategori dengan tautan langsung ke filter query `?cat=` di halaman Katalog. |
| `pages/katalog.html` | Katalog Produk | Tata letak dua kolom dengan **rail filter sticky persisten**, pencarian SKU/nama, pengurutan harga/nama, dan tombol reset. |
| `pages/detail-produk.html` | Detail Produk | Switcher thumbnail sudut foto, pemilih finishing & konfigurasi (dinamis memperbarui tautan WA), tab Spesifikasi/Material/Perawatan, dan JSON-LD `Product`. |
| `pages/koleksi.html` | Koleksi & Varian | Tab filter palet warna (`Monolith Slate`, `Glacier Light`, `Raw Timber`) serta arsip lengkap **12/12 foto studio** terhubung ke Lightbox. |
| `pages/unggulan.html` | Produk Unggulan | 3 objek prioritas dengan alasan kurasi, rekomendasi ruang, dan bingkai pedestal. |
| `pages/promo.html` | Promo & Penawaran | 3 penawaran bundling demo, tabel status stok indikatif demo, FAQ Accordion, formulir konsultasi frontend-only, peta showroom demo (OpenStreetMap + tautan Google Maps). |

## 2. File Pendukung, Gaya & Skrip
- `assets/css/style.css` — CSS3 murni (tanpa Tailwind/framework di output ZIP). Sistem warna: Glacier White (`#F4F7F8`), Deep Slate (`#131920`), Electric Lime (`#C5F82A`). Sistem bingkai: `.frame-plate`, `.frame-mat`, `.frame-index`, `.frame-pedestal`. Mendukung `prefers-reduced-motion`.
- `assets/js/translations.js` — Kamus bilingual simetris `window.ARUNIKA_I18N` (`id` default dan `en`). Mengatur judul halaman, meta description, label navigasi, produk, kategori, filter, tab, FAQ, testimoni demo, formulir, footer, dan caption 12 foto Lightbox.
- `assets/js/main.js` — Logika Vanilla JS tanpa dependensi eksternal: penyimpanan bahasa di `localStorage` (`arunika_supply_lang`), drawer seluler, elevasi header sticky, filter rail katalog, switcher foto/varian/tab detail produk, Lightbox 12 foto dengan navigasi keyboard (`ESC`, `←`, `→`), FAQ accordion, generator ringkasan WA pada formulir, dan tombol Back to Top.
- `assets/icons/emblems.svg` — Arsip sprite referensi ikon dan emblem garis Arunika Supply. Pada HTML produksi, SVG disematkan secara **inline** agar tetap tampil sempurna saat dibuka langsung lewat protokol `file://`.
- `favicon.svg` — Ikon tab peramban bergaya line-art geometris slate & electric lime.
- `sitemap.xml` & `robots.txt` — Konfigurasi SEO teknis awal untuk domain demo `https://arunikasupply-demo.id/`.

## 3. Tipografi & Dependensi Eksternal
- **Google Fonts (CDN):** `Bodoni Moda` (judul editorial), `Manrope` (teks isi & antarmuka), `IBM Plex Mono` (SKU, dimensi, harga, metadata). Jika peramban sedang offline, fallback ke font serif/sans/monospace sistem tetap bekerja rapi.
- **Peta Embed:** Menggunakan iframe `https://www.openstreetmap.org/export/embed.html` yang ramah privasi tanpa memerlukan API Key, dilengkapi tautan eksternal menuju Google Maps.
- **Tidak digunakan pada website ini:** React, Vite, bundler build wajib, CMS, backend PHP/Node, database SQL/NoSQL, sistem login, keranjang belanja, maupun payment gateway.

## 4. Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP ke folder komputer Anda.
2. Buka folder `ARUNIKA_SUPPLY_WEBSITE/`, lalu klik dua kali `index.html` untuk pratinjau cepat.
3. *(Disarankan untuk pengujian optimal)* Jalankan server statis sederhana dari dalam folder `ARUNIKA_SUPPLY_WEBSITE/` menggunakan ekstensi **Live Server** di VS Code, atau jalankan perintah berikut jika Python terpasang:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu akses `http://localhost:8080` di peramban.

## 5. Batasan Teknis yang Diketahui
- Perubahan bahasa `ID/EN` menyimpan preferensi di peramban pengguna (`localStorage`), bukan di sisi server.
- Formulir di `pages/promo.html` tidak menyimpan data ke database; tombol kirim hanya membentuk ringkasan teks siap kirim ke WhatsApp.
- Tag `<link rel="canonical">`, `og:url`, `og:image`, dan `sitemap.xml` masih mengarah ke domain placeholder `https://arunikasupply-demo.id/` dan wajib diganti ke domain asli sebelum publikasi.
