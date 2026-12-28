# Racik Pagi — Website Statis Multi-Halaman (D050)

Website demo portofolio **Racik Pagi** (kategori **Restoran & Kafe**, arah desain **D050 — Retro-Modern: Midnight Navy, Pale Blue & Brushed Silver**, paket **Business Web Proficient**). Dibangun murni dengan **HTML5, CSS3, dan Vanilla JavaScript** tanpa framework, mendukung dua bahasa penuh (**Bahasa Indonesia default / English**) menggunakan kamus `assets/js/translations.js` dan penyimpanan `localStorage`.

## Cara Menjalankan Secara Lokal

1. Ekstrak file ZIP hingga muncul folder `Racik_Pagi_WEBSITE/`.
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Edge, Safari) — seluruh navigasi, filter, kalkulator detail menu, Lightbox galeri, accordion FAQ, dan pengalih bahasa ID/EN berjalan langsung dengan path relatif.
3. Opsional (disarankan untuk pengujian server lokal): jalankan server statis sederhana dari dalam folder `Racik_Pagi_WEBSITE/`:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - Node.js: `npx serve .`

## Pemetaan 8 Halaman HTML & Menu Utama

| No | Menu ID | Menu EN | File HTML | Fungsi Utama |
|---|---|---|---|---|
| 01 | Beranda | Home | `index.html` | Hero midnight navy dengan stempel D050, ringkasan konsep, 3 menu unggulan, promo, testimoni contoh, peta lokasi, dan CTA reservasi |
| 02 | Tentang | About | `pages/tentang.html` | Cerita brand, visi & misi, 4 pilar bahan pilihan, dan lini masa ritual harian |
| 03 | Makanan | Food | `pages/menu-makanan.html` | Katalog menu makanan dengan filter kategori (Semua, Sarapan, Hidangan Utama, Camilan & Roti), info alergen, dan daftar lauk pendamping |
| 04 | Detail | Detail | `pages/detail-menu.html` | Pemilih hidangan (mendukung parameter `?item=...`), komposisi, porsi, indikator pedas, alergen, kalkulator harga tambahan, dan link WhatsApp |
| 05 | Minuman | Drinks | `pages/menu-minuman.html` | Katalog kopi, teh/matcha, & minuman dingin dengan filter kategori serta tombol Panas/Dingin per item |
| 06 | Promo | Offers | `pages/paket-promo.html` | 3 kartu paket makan/bundling musiman dan accordion syarat & ketentuan promo |
| 07 | Suasana | Spaces | `pages/suasana-area.html` | Profil 3 area duduk, tabel perbandingan kapasitas, dan **Galeri Interaktif 12 Foto WebP dengan Lightbox** |
| 08 | Fasilitas | Facilities | `pages/fasilitas.html` | 6 fasilitas restoran, accordion FAQ, peta lokasi, media sosial, dan formulir reservasi demo (validasi sisi klien) |

## Total Aset Foto

- Tepat **12 foto format WebP** tersimpan lokal di `assets/images/` (`01-hero-ruang-utama.webp` hingga `12-ruang-privat-keluarga.webp`), total ukuran ~850 KB.
- Seluruh 12 foto digunakan langsung di halaman-halaman website dan tampil lengkap di Galeri Interaktif Lightbox pada `pages/suasana-area.html`.

## Fitur yang Sudah Berfungsi (Frontend)

- Navigasi multi-halaman sticky dengan indikator halaman aktif (`aria-current="page"`) dan drawer navigasi mobile.
- Pengalih bahasa **ID / EN** di setiap halaman dengan persistensi `localStorage` (`racik_pagi_lang`).
- Filter kategori interaktif di Menu Makanan, Menu Minuman, dan Galeri.
- Pemilih hidangan & kalkulator estimasi subtotal tambahan di Detail Menu.
- Pengalih suhu **Panas / Dingin** per minuman yang menyesuaikan harga.
- Galeri **Lightbox layar penuh** (dukungan klik tombol & keyboard `ArrowLeft`, `ArrowRight`, `Escape`).
- Accordion syarat promo & FAQ, animasi scroll reveal (menghormati `prefers-reduced-motion`), fallback gambar, serta tombol Kembali ke Atas.
- Validasi sisi klien pada formulir reservasi demo dengan ringkasan lokal dan tombol lanjut ke WhatsApp.
- SEO on-page statis (`<title>`, `<meta name="description">`, canonical, Open Graph, Twitter Card, Schema.org JSON-LD `Restaurant` & `FAQPage`, `sitemap.xml`, `robots.txt`, `favicon.svg`).

## Fitur yang Membutuhkan Layanan Eksternal / Backend

- **Pengiriman otomatis formulir reservasi ke email/database**: Saat ini bersifat **demonstrasi frontend-only** (tidak mengirim atau menyimpan data ke server). Memerlukan layanan seperti Formspree, EmailJS, atau endpoint backend khusus.
- **Pemesanan meja otomatis / payment gateway / CMS / login**: Tidak termasuk dalam spesifikasi paket Business Web Proficient.
- **Domain final, hosting produksi, HTTPS/SSL, Google Search Console, & Analytics**: Perlu disiapkan pemilik bisnis saat publikasi.

## Dokumentasi Pendamping

- `README_PANDUAN_PENGGANTIAN.md` — Panduan lengkap mengganti demo menjadi data bisnis asli, termasuk potongan kode HTML SEO asli (`KODE SAAT INI` vs `KODE PENGGANTI`).
- `README_TEKNIS.md` — Penjelasan teknis struktur folder, script, CSS, dan cara deploy.
- `KONFIGURASI_DAN_INTEGRASI.md` — Daftar status integrasi eksternal dan langkah aktivasi.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar pemeriksaan akhir sebelum website tayang.
