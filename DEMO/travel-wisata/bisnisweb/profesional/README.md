# Bumi Jelajah — Website Demo D065 (Travel & Wisata)

Website statis murni (**HTML5, CSS3, JavaScript**) dwibahasa (**Bahasa Indonesia default / English**) untuk usaha **Travel & Wisata** dengan karakter visual **Art-Directed Cinematic Storytelling** (foto *full-bleed* dengan *layered caption*, rel cerita vertikal di sisi kiri bernomor bab `01–05`, palet *Terracotta*, *Sand*, dan *Dark Olive*, tipografi serif editorial **`Fraunces`** berpasangan dengan **`DM Sans`**).

- **Kode Demo**: `D065`
- **Kategori Bisnis**: Travel & Wisata
- **Paket Acuan**: `Business Web Professional — VEBBEWEB`
- **Nama Usaha Demo**: `Bumi Jelajah` (data fiktif / placeholder)
- **Domain Placeholder**: `https://bumijelajah.example`
- **Jumlah Halaman HTML**: **10 halaman** (`index.html` + 9 halaman di folder `pages/`)
- **Jumlah Foto Lokal**: **6 foto** unik bertema perjalanan & lanskap Nusantara di `assets/images/` (dalam batas konservatif maksimal `14` foto dari ringkasan paket)

> **Catatan Demo**: Seluruh nama usaha, alamat kantor, nomor WhatsApp, email, harga paket indikatif, ulasan pelanggan, dan jadwal perjalanan pada proyek ini adalah **data demo** untuk presentasi portofolio. Ganti seluruh data contoh mengikuti [`README_PANDUAN_PENGGANTIAN.md`](./README_PANDUAN_PENGGANTIAN.md) sebelum publikasi ke domain resmi.

---

## Daftar 10 Halaman

| No | File | Judul Halaman | Konten & Fitur Utama |
|---|---|---|---|
| 1 | `index.html` | Beranda Travel | Hero sinematik *full-bleed* dengan *layered caption*, rel bab vertikal (`01–05`), cerita filosofi, 3 rute unggulan, metrik lapangan, slider testimoni, CTA konsultasi, skema `TravelAgency` JSON-LD |
| 2 | `pages/tentang.html` | Tentang Operator | Profil, latar belakang, visi-misi, serta galeri ekspedisi 6 frame dengan Lightbox layar penuh (`Esc` / panah kiri-kanan) |
| 3 | `pages/destinasi.html` | Destinasi Wisata | Filter kategori destinasi (*Semua*, *Kepulauan*, *Pegunungan*, *Budaya*, *Alam Liar*) dengan penghitung dinamis |
| 4 | `pages/detail-destinasi.html` | Detail Destinasi | Tab interaktif (*Flores & Komodo*, *Kaldera Jawa*, *Warisan & Tenun*), musim terbaik, durasi ideal, akses, dan tips lapangan |
| 5 | `pages/paket-perjalanan.html` | Paket Perjalanan | Kartu 3 paket unggulan beserta tabel perbandingan fasilitas termasuk / tidak termasuk |
| 6 | `pages/detail-paket.html` | Detail Paket & Itinerary | Akordeon rencana perjalanan per hari (`Hari 01–04`) dan kalkulator simulasi anggaran grup (potongan 8% ≥ 6 peserta, 14% ≥ 10 peserta) |
| 7 | `pages/aktivitas.html` | Aktivitas & Pengalaman | Daftar pengalaman lapangan: snorkeling teluk tenang, trekking fajar, lokakarya tenun ikat, jamuan dapur kampung |
| 8 | `pages/transportasi-akomodasi.html` | Transportasi & Akomodasi | Kelas armada darat privat, kapal kayu phinisi kabin privat, serta eko-lodge & rumah kayu butik |
| 9 | `pages/privat-grup.html` | Paket Privat & Grup | Pilihan perjalanan privat vs grup kecil, formulir permintaan rute dengan validasi sisi klien -> ringkasan & tautan WhatsApp manual, serta peta Google Maps demo |
| 10 | `pages/panduan-perjalanan.html` | Panduan Perjalanan | Daftar barang bawaan, etika & keselamatan destinasi, serta akordeon FAQ |

---

## Struktur Folder Proyek

```text
BUMI_JELAJAH_WEBSITE/
├── index.html
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── utils.js
│   │   ├── translations.js
│   │   └── main.js
│   └── images/
│       ├── bumi-hero-ridge.jpg
│       ├── bumi-coast-phinisi.jpg
│       ├── bumi-temple-mist.jpg
│       ├── bumi-culture-weave.jpg
│       ├── bumi-camp-lodge.jpg
│       └── bumi-reef-lagoon.jpg
└── pages/
    ├── tentang.html
    ├── destinasi.html
    ├── detail-destinasi.html
    ├── paket-perjalanan.html
    ├── detail-paket.html
    ├── aktivitas.html
    ├── transportasi-akomodasi.html
    ├── privat-grup.html
    └── panduan-perjalanan.html
```

---

## Cara Menjalankan di Lokal

1. Ekstrak arsip `065_BUMI_JELAJAH_WEBSITE_FINAL.zip`.
2. Buka folder `BUMI_JELAJAH_WEBSITE/`.
3. **Opsi 1**: Buka `index.html` langsung di browser.
4. **Opsi 2 (Disarankan)**: Jalankan server statis lokal:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu kunjungi `http://localhost:8080`.

---

## Batasan Teknis Saat Ini

- Website bersifat **statis murni** (tanpa backend server, database, maupun payment gateway).
- Formulir permintaan pada `pages/privat-grup.html` hanya memvalidasi dan membuat ringkasan pesan WhatsApp **manual** di sisi klien.
- Pengaturan domain produksi, HTTPS/SSL, verifikasi Google Search Console, GA4, dan endpoint backend email/reservasi perlu dihubungkan sendiri saat masuk ke tahap produksi (lihat [`KONFIGURASI_DAN_INTEGRASI.md`](./KONFIGURASI_DAN_INTEGRASI.md)).
