# Roda Kencana — Website Rental Mobil (D040)

Website statis **multipage (6 halaman HTML terpisah)** untuk brand **Roda Kencana**, berfokus **100% pada rental mobil penumpang** (tanpa penyewaan motor) dengan arah desain **D040 Editorial Swiss Minimalism** (palet Plum, Soft Rose, Warm Charcoal; tipografi Plus Jakarta Sans & IBM Plex Mono).

## Daftar Halaman (Total: 6 File HTML)

| No | Halaman | Lokasi File | Pemetaan Menu | Fungsi Utama |
|---|---|---|---|---|
| 01 | Beranda Rental | `index.html` | Beranda | Hero split-screen, 3 kartu armada unggulan, keunggulan, ringkasan paket & area, CTA WhatsApp |
| 02 | Tentang Rental | `pages/tentang.html` | Tentang | Latar belakang, 4 komitmen operasional, foto interior & pengemudi, jangkauan kota |
| 03 | Katalog Kendaraan | `pages/katalog.html` | Armada | 6 unit mobil, filter kategori (City Car, MPV, SUV, Sedan, Listrik), filter kota, urut tarif |
| 04 | Detail Kendaraan | `pages/detail.html` | Detail Unit | Foto, spesifikasi, fitur kabin, pemilih unit (`?id=`), kalkulator tarif, simulasi permintaan & WA |
| 05 | Paket Sewa | `pages/paket.html` | Paket Sewa | Paket harian, mingguan, bulanan korporat, tabel perbandingan layanan, sorotan pengemudi |
| 06 | Syarat Penyewaan | `pages/syarat.html` | Syarat | Usia minimum, SIM A, dokumen, deposit, FAQ accordion, peta Google Maps, formulir demo & kontak |

## Fitur yang Berfungsi (Frontend Statis)

- **Navigasi Multipage & Mobile Menu**: 6 menu utama konsisten di seluruh halaman dengan penanda halaman aktif (`is-active` & `aria-current="page"`).
- **Sistem Bilingual ID / EN**: Bahasa Indonesia sebagai bahasa default; tombol pengalih `ID / EN` di header menerjemahkan seluruh halaman dan tersimpan di `localStorage` (`roda_kencana_lang`).
- **Filter & Pengurutan Katalog**: Berjalan penuh di sisi klien pada `pages/katalog.html`.
- **Kalkulator Estimasi & Pemilih Unit**: Berjalan pada `pages/detail.html?id=...` dan otomatis membentuk pesan WhatsApp yang relevan.
- **Accordion FAQ, Tombol Back to Top, & Validasi Formulir Demo**: Berjalan tanpa server.

## Fitur yang Memerlukan Layanan / Backend Eksternal

- **Pengiriman Formulir Reservasi / Kontak**: Saat ini hanya validasi sisi klien (demo) dan belum menyimpan ke database atau mengirim email. Untuk pemesanan nyata gunakan tombol WhatsApp atau integrasikan dengan backend/API/email gateway.
- **Google Maps Embed**: Menggunakan tautan peta lokasi contoh Jakarta Selatan; ganti query alamat sesuai kantor asli pelanggan.
- **Domain, SSL, Hosting, & Search Console**: Perlu disiapkan saat publikasi (lihat `KONFIGURASI_DAN_INTEGRASI.md`).

## Aset Foto (Total: 8 File Lokal)

Seluruh foto berada di `assets/images/` (tepat 8 foto sesuai batas konservatif paket):
`hero-suv-villa.jpg`, `mpv-family.jpg`, `city-hatchback.jpg`, `suv-obsidian.jpg`, `ev-crossover.jpg`, `sedan-executive.jpg`, `interior-cabin.jpg`, `chauffeur-arrival.jpg`.

## Cara Menjalankan di Komputer Lokal

1. Ekstrak file ZIP sehingga terbentuk folder `RODA_KENCANA_WEBSITE/`.
2. Buka `RODA_KENCANA_WEBSITE/index.html` langsung di browser modern (Chrome, Firefox, Edge, Safari), **atau** jalankan server statis lokal (misalnya `python3 -m http.server 8000` di dalam folder tersebut lalu buka `http://localhost:8000`).

Untuk panduan penggantian konten, SEO, dan persiapan publikasi, baca `README_PANDUAN_PENGGANTIAN.md`, `README_TEKNIS.md`, `KONFIGURASI_DAN_INTEGRASI.md`, dan `CHECKLIST_SEBELUM_PUBLIKASI.md`.
