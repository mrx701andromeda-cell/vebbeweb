# Lembayung Villa — Website Statis (D078)

Situs web statis murni (**HTML, CSS, JavaScript**) untuk konsep **Lembayung Villa** (Kategori: Villa · Paket Signature Web Basic). Seluruh tarif, alamat, nomor telepon, email, domain contoh (`lembayungvilla.example`), dan pesan formulir adalah **data demonstrasi**.

## Ciri Desain & Identitas Visual
- **Arah Visual:** Art-directed cinematic storytelling dengan navigasi rel kiri tetap (*anchored side navigation rail* `236px` pada desktop; *sticky top bar* + drawer pada layar `<= 960px`).
- **Palet Warna:** Slate (`#182026` / `#222D35`), Glacier White (`#F3F6F8`), dan aksen Electric Lime (`#C8FF3E`).
- **Tipografi:** `Manrope` (sans-serif minimalis) dan `JetBrains Mono` (indeks & anotasi editorial).
- **Bahasa:** Dwi-bahasa Indonesia (`id`, bawaan) dan Inggris (`en`) via `assets/js/translations.js` (`localStorage["lembayung_villa_lang"]`).

## Daftar 8 Halaman HTML
1. `index.html` — Beranda Villa (Hero layar penuh + bab 01–04)
2. `pages/tentang-villa.html` — Tentang Villa, konsep arsitektur, & peta lokasi demo
3. `pages/tipe-villa.html` — Katalog 4 unit villa dengan filter kapasitas (`1–2 Kamar` / `3–4 Kamar`)
4. `pages/detail-unit.html` — Detail unit dinamis (`?id=LV-01` s.d. `LV-04`) tanpa `<img>` statis
5. `pages/fasilitas-villa.html` — Presentasi fasilitas kolam infinity, dapur batu slate, & amenitas standar
6. `pages/pengalaman-menginap.html` — Pengalaman menginap dengan tab interaktif (Kolam, Makan, Wellness, Jalur)
7. `pages/paket-penawaran.html` — 3 paket menginap & formulir permintaan reservasi demo (draf WhatsApp sisi klien)
8. `pages/layanan-tambahan.html` — Tabel layanan opsional & akordeon FAQ

## Batas Aset Foto (Tepat 10 Foto Unik)
Seluruh website menggunakan **tepat 10 file JPEG lokal unik** di `assets/images/` dengan **tepat 10 tag `<img>` statis** (pemetaan 1:1 tanpa duplikat):
- `index.html`: `01-hero-villa-twilight.jpg` (1)
- `pages/tentang-villa.html`: `02-about-courtyard-path.jpg` (1)
- `pages/tipe-villa.html`: `03-unit-ridge-suite.jpg`, `04-unit-canopy-villa.jpg`, `05-unit-horizon-residence.jpg`, `06-unit-sanctuary-estate.jpg` (4)
- `pages/detail-unit.html`: 0 `<img>` statis (dirender dinamis oleh `main.js` dari file `03`–`06`)
- `pages/fasilitas-villa.html`: `07-facility-infinity-pool.jpg`, `08-facility-living-kitchen.jpg` (2)
- `pages/pengalaman-menginap.html`: `09-experience-cliffside-pool.jpg` (1)
- `pages/paket-penawaran.html`: 0 `<img>` statis
- `pages/layanan-tambahan.html`: `10-service-breakfast-tray.jpg` (1)

## Fitur Utama
- Navigasi rel kiri responsif + drawer seluler + *skip link* aksesibilitas.
- Sakelar bahasa `ID / EN` instan dengan persistensi `localStorage`.
- Sorotan unit villa & filter kapasitas (`all`, `small`, `large`).
- Halaman detail unit dinamis dengan pengalih unit (`switcher`) dan tampilan spesifikasi.
- Lightbox foto beraksesibilitas (`Esc` untuk menutup, fokus kembali).
- Tab pengalaman menginap, akordeon FAQ, dan tombol kembali ke atas.
- Formulir permintaan reservasi demo dengan validasi sisi klien dan tautan draf WhatsApp (`wa.me`).

## Cara Membuka Secara Lokal
Cukup ekstrak arsip ZIP lalu buka `index.html` di peramban modern, atau jalankan server statis sederhana (misal `npx serve` atau `python3 -m http.server`) dari dalam folder `LEMBAYUNG_VILLA_WEBSITE/`.

## Dokumentasi Lengkap
- `README_PANDUAN_PENGGANTIAN.md` — Panduan penggantian teks, foto, kontak, tarif, dan item SEO verbatim per file HTML.
- `README_TEKNIS.md` — Rincian arsitektur kode, CSS tokens, JS hooks, dan aksesibilitas.
- `KONFIGURASI_DAN_INTEGRASI.md` — Panduan penyesuaian WhatsApp, email, peta, domain, dan SEO.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa sebelum peluncuran produksi.
