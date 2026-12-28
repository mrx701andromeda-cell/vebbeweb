# Sambal Sore — Website Statis Multipage (D086)

Website portofolio **Sambal Sore** (Restoran & Kafe) berdasarkan spesifikasi resmi **Signature Web Proficient** — **10 halaman HTML terpisah**, **tepat 14 foto WebP lokal**, **bilingual Bahasa Indonesia (default) & English**, serta desain teknis blueprint dengan motif *photo contact-sheet* dalam palet terracotta, sand, dan dark olive.

## Daftar 10 Halaman & Pemetaan Menu

| No | File HTML | Menu Navigasi | Isi Utama |
|---|---|---|---|
| 01 | `index.html` | Beranda | Hero, konsep restoran, 4 menu unggulan, tab kategori interaktif, paket & promo, slider testimoni, peta lokasi, FAQ |
| 02 | `pages/tentang.html` | Restoran → Tentang Restoran | Cerita brand, visi & misi, 4 bahan pilihan, alur pengalaman bersantap |
| 03 | `pages/menu-makanan.html` | Menu → Menu Makanan | Katalog 8 hidangan dengan *persistent left filter rail*, harga, level pedas, info alergen |
| 04 | `pages/detail-menu.html` | Menu → Detail Menu | Switcher 6 hidangan unggulan, komposisi, skala pedas 1–5, kalkulator tambahan frontend, rekomendasi pasangan |
| 05 | `pages/menu-minuman.html` | Menu → Menu Minuman | Filter rail minuman, foto 3 sajian utama, tabel lengkap ukuran & opsi panas/dingin |
| 06 | `pages/paket-promo.html` | Penawaran → Paket & Promo | Filter bundling meja & promo musiman, accordion syarat & ketentuan |
| 07 | `pages/suasana-area.html` | Restoran → Suasana & Area | Area indoor/outdoor/privat, matriks kapasitas, **galeri contact-sheet 14 foto + Lightbox** |
| 08 | `pages/fasilitas.html` | Restoran → Fasilitas Restoran | Wi-Fi, parkir, ramah keluarga, akses kursi roda, mushola, pembayaran, FAQ fasilitas |
| 09 | `pages/reservasi.html` | Reservasi (CTA) | Alur reservasi, jam layanan, peta, formulir permintaan reservasi non-otomatis + ringkasan WhatsApp |
| 10 | `pages/catering-acara.html` | Penawaran → Catering & Acara | Paket nasi box, prasmanan, jamuan privat, formulir permintaan penawaran non-otomatis |

## Cara Menjalankan Lokal
1. Ekstrak file ZIP `086_Sambal_Sore_WEBSITE_FINAL.zip`.
2. Buka folder `Sambal_Sore_WEBSITE`.
3. Klik dua kali `index.html` **atau** jalankan server lokal ringan (opsional) dengan `python3 -m http.server 8000` agar URL query & font berjalan mulus.

## Fitur Frontend yang Aktif
- Bilingual ID/EN penuh dengan penyimpanan `localStorage` (`sambal_sore_lang`).
- Sticky navigation bar dengan dropdown terstruktur & active page indicator (`aria-current="page"`).
- Mobile slide-over drawer menu responsif (HP, tablet, desktop).
- Filter kategori pada Menu Makanan, Menu Minuman, Paket & Promo, dan Galeri.
- Tab interaktif kategori pada Beranda.
- Switcher Detail Menu (`?item=...`) + simulasi estimasi harga tambahan.
- Galeri Contact-Sheet **14 foto** dengan Lightbox (panah kiri/kanan, tombol ESC, counter `01 / 14`).
- Slider testimoni interaktif & accordion FAQ.
- Formulir validasi klien untuk Reservasi & Catering yang membuat ringkasan pesan siap kirim ke WhatsApp.
- Tombol WhatsApp melayang & Back to Top.

## Fitur yang Memerlukan Layanan Eksternal / Backend
- Penyimpanan reservasi/catering otomatis ke database atau email server.
- Payment gateway & keranjang belanja otomatis.
- Google Search Console, Analytics, dan verifikasi Google Business Profile.

Lihat pula dokumentasi lengkap di root folder ini: `README_PANDUAN_PENGGANTIAN.md`, `README_TEKNIS.md`, `CHECKLIST_SEBELUM_PUBLIKASI.md`, dan `KONFIGURASI_DAN_INTEGRASI.md`.
