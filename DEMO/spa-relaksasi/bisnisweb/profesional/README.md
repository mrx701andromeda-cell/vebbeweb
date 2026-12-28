# Nadi Wellness — Website Demo Portofolio VEBBEWEB (D072)

Website statis murni (**HTML5, CSS3, JavaScript Vanilla**) untuk **Nadi Wellness** — kategori **Spa & Relaksasi** (Paket **Business Web Professional**, 10 halaman terpisah, **14 foto WebP lokal** sesuai batas konservatif paket).

> **Catatan Konsistensi Batas Foto:** Pada metadata ringkasan tertulis maksimal 16 foto, sedangkan pada bagian layanan tercantum maksimal 14 foto. Proyek ini menggunakan batas yang lebih konservatif yaitu **tepat 14 file foto WebP lokal** di `assets/images/`.

## Identitas Visual Unik (D072)
- **Arah Desain:** Presisi arsitektural bergaya blueprint, panel modular bento, garis tipis 1px (*hairline*), dan **bingkai lengkung arsitektural (*arched architectural frames*)**.
- **Palet Warna:** Oxblood (`#3D0E14`), Parchment (`#F4EFE6`), dan Muted Gold (`#B49253`).
- **Tipografi:** `Barlow Condensed` (display), `Plus Jakarta Sans` (paragraf), dan `IBM Plex Mono` (spesifikasi & angka tabular).

## Daftar 10 Halaman & Pemetaan Menu

| No | Menu | File HTML | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda / Home | `index.html` | Hero arsitektural, strip spesifikasi, treatment unggulan, keunggulan, tab fasilitas, promo & slider testimoni, peta Google Maps, modal reservasi |
| 02 | Tentang / About | `pages/tentang.html` | Filosofi "Nadi", visi, misi, garis waktu tonggak, tautan tim praktisi |
| 03 | Treatment / Treatments | `pages/treatment.html` | Katalog 8 layanan dengan **filter kategori interaktif** |
| 04 | Detail / Details | `pages/detail-treatment.html` | **Tab spesifikasi interaktif**, tahapan, manfaat, kontraindikasi, dan **peta zona fokus tubuh (SVG)** |
| 05 | Paket / Packages | `pages/paket.html` | Paket Couple Sanctuary, Half-Day Relaxation, Signature Nadi Journey, dan accordion ketentuan |
| 06 | Terapis / Therapists | `pages/terapis.html` | 4 profil praktisi demo (monogram), panduan skala tekanan, dan standar kebersihan |
| 07 | Fasilitas / Facilities | `pages/fasilitas.html` | Denah zona bento untuk suite, rain shower, sauna cedar, bak basalt, lounge teh, dan amenitas |
| 08 | Ritual / Ritual | `pages/ritual.html` | Timeline 5 fase kedatangan hingga aftercare & tab persiapan tamu |
| 09 | Harga / Pricing | `pages/harga.html` | Tabel tarif dengan tab interaktif (`Treatment`, `Add-on`, `Durasi Ekstra`, `Paket`), FAQ accordion, formulir demo & peta lokasi |
| 10 | Galeri / Gallery | `pages/galeri.html` | 14 pelat dokumentasi arsitektural dengan filter kategori & **Lightbox interaktif** |

## Fitur yang Bekerja (Frontend)
- **Bilingual Penuh ID / EN** (`id` default, tersimpan di `localStorage` kunci `nadi_lang`, berpindah konsisten di seluruh 10 halaman).
- Navigasi *sticky* desktop & laci navigasi mobile responsif (*advanced mobile drawer*).
- Penanda halaman aktif (`is-active` & `aria-current="page"`).
- Filter kategori Treatment & Galeri.
- Tab interaktif (Fasilitas Beranda, Detail Treatment + Peta SVG, Persiapan Ritual, Tabel Harga).
- Galeri Lightbox (dukungan tombol panah keyboard & `Esc`).
- Slider testimoni interaktif.
- Accordion FAQ & ketentuan.
- Modal & formulir reservasi demonstrasi dengan validasi sisi klien dan generator draf pesan **WhatsApp** (`wa.me`).
- Tombol WhatsApp mengambang kontekstual & tombol Back to Top.
- Peta Google Maps embed & tautan eksternal.
- Animasi *scroll reveal* aman untuk `prefers-reduced-motion`.

## Fitur yang Membutuhkan Layanan Eksternal / Backend (Belum Aktif Otomatis)
- **Pengiriman formulir otomatis ke email/database:** Formulir saat ini adalah simulasi sisi klien; pesan diteruskan manual melalui tautan WhatsApp.
- **Sistem booking otomatis / kalender real-time / payment gateway:** Tidak termasuk dalam cakupan paket.

## Cara Menjalankan Secara Lokal
1. Ekstrak folder `NADI_WELLNESS_WEBSITE`.
2. Buka `index.html` langsung di browser modern **atau** jalankan server lokal ringan agar fitur query string/font berjalan optimal:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - Node (`npx`): `npx serve .`
   - VS Code: gunakan ekstensi **Live Server**.

## Aset Foto & Lisensi
Seluruh **14 file gambar** disimpan lokal dalam format `.webp` di `assets/images/` (total ±1,3 MB). Seluruh visual terdiri dari 6 komposisi arsitektural utama yang dibuat khusus untuk demo Nadi Wellness dan 8 potongan detail terkurasi dari seri tersebut agar palet warna seragam. Ganti dengan foto bisnis asli pelanggan sebelum publikasi komersial.

## Dokumentasi Pendamping
- `README_PANDUAN_PENGGANTIAN.md` — Panduan penggantian demo lengkap (termasuk potongan kode SEO asli per halaman).
- `README_TEKNIS.md` — Peta struktur folder, fungsi file, dan panduan teknis/deploy.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum website dirilis.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status layanan eksternal, konfigurasi, dan langkah aktivasi.
