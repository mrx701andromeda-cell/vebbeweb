# Lauk Loka — Website Demo Restoran & Kafe (D062)

Website statis murni (**HTML5, CSS3, JavaScript**) multi-page dan bilingual (**Bahasa Indonesia / Bahasa Inggris**) untuk **Lauk Loka**, disusun sesuai struktur paket **Business Web Professional — VEBBEWEB**.

## Jumlah Halaman & Aset Foto
- **Total halaman HTML:** **10 halaman** (`index.html` + 9 file di `pages/`).
- **Total file foto unik di `assets/images/`:** **6 foto lokal** (`.jpg`), berada di bawah batas konservatif spesifikasi (**14 foto**, merujuk catatan konsistensi antara batas 16 pada metadata/ringkasan dan 14 pada bagian layanan).

## Pemetaan Halaman & Menu

| No | File | Fungsi / Halaman | Bahasa |
|---|---|---|---|
| 01 | `index.html` | Beranda Restoran (Hero sinematik full-bleed, pita operasional, konsep dapur editorial, galeri sajian unggulan obsidian, catering split, pull-quote testimoni, peta, FAQ) | ID / EN |
| 02 | `pages/tentang.html` | Tentang Restoran (Cerita brand, filosofi bumbu, jejak konsep) | ID / EN |
| 03 | `pages/menu-makanan.html` | Menu Makanan (9 hidangan, filter kategori, informasi alergen) | ID / EN |
| 04 | `pages/detail-menu.html` | Detail Menu (Tab 2 hidangan utama, tingkat kepedasan, simulasi tambahan & total harga) | ID / EN |
| 05 | `pages/menu-minuman.html` | Menu Minuman (6 minuman, pengubah ukuran & suhu panas/dingin dengan harga dinamis) | ID / EN |
| 06 | `pages/paket-promo.html` | Paket & Promo (Tab paket makan, promo musiman, syarat & ketentuan) | ID / EN |
| 07 | `pages/suasana-area.html` | Suasana & Area (3 area duduk, tabel kapasitas, galeri interaktif Lightbox 6 foto) | ID / EN |
| 08 | `pages/fasilitas.html` | Fasilitas Restoran (6 fasilitas utama + FAQ accordion kunjungan) | ID / EN |
| 09 | `pages/reservasi.html` | Reservasi Meja (Langkah reservasi, jam layanan, peta, formulir non-otomatis + ringkasan WhatsApp) | ID / EN |
| 10 | `pages/catering-acara.html` | Catering & Acara (3 paket catering, simulasi estimasi biaya, draf penawaran WhatsApp) | ID / EN |

## Fitur yang Sudah Berfungsi (Frontend)
- Navigasi sticky ringkas dengan dropdown `Lainnya` dan drawer seluler penuh (10 halaman terjangkau).
- Penanda halaman aktif (`is-active` / `aria-current="page"`).
- Pengalih bahasa **ID / EN** di header dan menu seluler, tersimpan otomatis di `localStorage` (`lauk_loka_lang`).
- Filter kategori menu makanan (`assets/js/main.js`).
- Tab interaktif di Detail Menu dan Paket & Promo.
- Kalkulator simulasi tambahan lauk, ukuran/suhu minuman, dan estimasi awal catering.
- Slider testimoni interaktif (sebelumnya / berikutnya).
- Accordion FAQ di Beranda dan Fasilitas.
- Galeri Lightbox interaktif dengan navigasi tombol dan keyboard (`Escape`, `ArrowLeft`, `ArrowRight`).
- Validasi formulir sisi klien + pembuatan ringkasan permintaan yang diteruskan manual ke WhatsApp.
- Animasi kemunculan elemen saat scroll (`prefers-reduced-motion` aman), tombol kembali ke atas, dan fallback gambar otomatis.

## Fitur yang Memerlukan Layanan / Backend Eksternal
- **Pengiriman formulir reservasi dan catering otomatis** (database/email/sistem booking): **BELUM AKTIF**. Saat ini murni menyusun ringkasan di layar untuk diteruskan manual lewat WhatsApp (`wa.me`).
- **Pembayaran online / keranjang belanja / akun pengguna / CMS**: **Tidak termasuk** dalam ruang lingkup paket ini.

## Cara Menjalankan Secara Lokal
Ekstrak folder `LAUK_LOKA_WEBSITE`, lalu buka `index.html` langsung di browser modern, atau jalankan server statis lokal sederhana dari dalam folder tersebut:

```bash
python3 -m http.server 8000
```

Lalu kunjungi `http://localhost:8000`.

## Dokumentasi Lengkap di Root Proyek
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci penggantian identitas, konten, foto, kontak, bilingual, dan potongan kode HTML SEO aktual.
- `README_TEKNIS.md` — Arsitektur folder, skrip, styling, performa, dan cara publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status integrasi eksternal (WhatsApp, Google Maps, formulir, font).
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum website dirilis.
