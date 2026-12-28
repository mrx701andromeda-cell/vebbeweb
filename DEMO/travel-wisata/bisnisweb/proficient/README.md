# Langkah Timur — Website Statis Multi-Halaman (D053)

Website statis murni (HTML5, CSS3, JavaScript murni) untuk brand demo **Langkah Timur** (kategori Travel & Wisata — Paket Business Web Proficient). Seluruh teks antarmuka mendukung dua bahasa (**Bahasa Indonesia** sebagai default dan **English**) melalui kamus lokal `assets/js/translations.js`.

## Daftar 8 Halaman HTML & Pemetaan Menu

| No | Label Menu (ID / EN) | File Aktual | Isi Utama |
|---|---|---|---|
| 01 | Beranda / Home | `index.html` | Hero asimetris Pulau Padar, paket unggulan, keunggulan operator, pratinjau pengalaman, testimoni demo, dan CTA |
| 02 | Tentang / About | `pages/tentang.html` | Profil operator, latar belakang, visi & misi, spesialisasi wilayah, tim demo, dan komitmen perjalanan |
| 03 | Destinasi / Destinations | `pages/destinasi.html` | Atlas 6 destinasi dengan filter kategori (`Semua`, `Bahari`, `Sabana & Darat`, `Budaya`) dan matriks musim |
| 04 | Panduan / Guide | `pages/detail-destinasi.html` | Tab interaktif detail lokasi (Padar, Misool, Wairinding), akses, aktivitas, tips, dan pratinjau Lightbox |
| 05 | Paket / Packages | `pages/paket.html` | Pilihan 4 paket perjalanan dengan filter durasi, harga indikatif, rincian termasuk/tidak termasuk, syarat, dan FAQ Accordion |
| 06 | Itinerari / Itinerary | `pages/detail-paket.html` | Rundown harian Hari 01–05 dalam Accordion dan formulir simulasi konsultasi (frontend-only) |
| 07 | Aktivitas / Experiences | `pages/aktivitas.html` | Ringkasan pengalaman dan **Galeri Interaktif 12 Foto** dengan filter serta Lightbox navigasi keyboard |
| 08 | Armada / Fleet | `pages/transportasi.html` | Detail kapal phinisi, SUV 4x4, akomodasi transit, tabel kelas layanan, kontak demo, dan Google Maps |

## Fitur yang Sudah Berfungsi (Frontend)
- Navigasi multi-halaman responsif dengan sticky header dan penanda halaman aktif (`aria-current="page"`).
- Menu mobile slide-over drawer.
- Pengalih bahasa dwibahasa ID / EN yang tersimpan di `localStorage` (`langkah_timur_lang`) lintas seluruh 8 halaman.
- Galeri interaktif 12 foto WebP dengan Lightbox (Esc, panah kiri/kanan, tombol tutup, dan keterangan dwibahasa).
- Filter kategori di halaman Destinasi, Paket, dan Galeri.
- Tab switcher lokasi di halaman Panduan Destinasi.
- Accordion aksesibel untuk FAQ dan Rundown Itinerari Harian.
- Formulir konsultasi sisi browser yang memvalidasi input dan menampilkan ringkasan siap kirim ke WhatsApp.
- Tombol WhatsApp mengambang, tombol kembali ke atas, dan embed Google Maps lokasi demo.

## Fitur yang Memerlukan Layanan / Backend Eksternal
- Pengiriman email atau penyimpanan database otomatis dari formulir konsultasi pada `pages/detail-paket.html`.
- Sistem booking otomatis, pembayaran online (payment gateway), akun login, dan dashboard admin (tidak termasuk dalam paket ini).
- Penggantian domain demo `https://langkahtimur-demo.id` ke domain final pelanggan.

## Cara Menjalankan di Lokal
1. Buka langsung `index.html` di browser modern (Chrome, Firefox, Safari, Edge).
2. Atau jalankan server statis sederhana dari folder website (contoh: `python3 -m http.server 8000`) lalu buka `http://localhost:8000`.

## Paket Dokumentasi
- `README_PANDUAN_PENGGANTIAN.md` — panduan rinci mengganti identitas, konten, aset, dan potongan kode HTML SEO asli.
- `README_TEKNIS.md` — arsitektur file, CSS/JS, dan cara publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — status fitur, integrasi eksternal, dan langkah aktivasi.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar periksa QA sebelum publikasi.
