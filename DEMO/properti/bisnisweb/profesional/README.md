# KotaKita Realty — Website Statis Multi-Page (VEBBEWEB D067)

Paket website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk konsultan properti dan hunian biophilic **KotaKita Realty**. Seluruh tampilan menggunakan identitas visual baru bernuansa **Oxblood (`#4E1D21`)**, **Parchment (`#F5EFE4`)**, dan **Muted Gold (`#B09158`)**, tipografi **Playfair Display + Jost**, logo **Stamped Circular Seal (`KK`)**, header **Split-Crest Centered**, dan bingkai foto **Botanical Arch**.

> **Catatan Data Demo:** Seluruh nama listing, harga, luas tanah/bangunan, status sertifikat, alamat (`Jl. Ciumbuleuit No. 67, Bandung`), nomor telepon (`(022) 5550-0670`), WhatsApp (`+62 811-2345-067`), dan email (`advisory@kotakitarealty-demo.example`) adalah **data contoh simulasi demo portofolio** dan wajib diganti sebelum publikasi.

## Daftar 10 Halaman HTML

| No | File | Fungsi |
|---|---|---|
| 1 | `index.html` | Beranda: Hero arch monumental, 4 metrik, 3 pilar kurasi, listing unggulan, kalkulator KPR cepat, testimoni slider |
| 2 | `pages/profil.html` | Profil developer/agen, visi, misi, timeline riwayat (demo), layanan konsultasi |
| 3 | `pages/katalog.html` | Katalog 6 properti contoh dengan **filter ganda** (Tipe Properti + Lokasi) |
| 4 | `pages/detail-properti.html` | Detail unit dinamis (`?unit=`), galeri pendukung, spesifikasi, status sertifikat demo, formulir permintaan survei |
| 5 | `pages/proyek.html` | 3 proyek kawasan hijau lengkap dengan progress bar pembangunan (contoh) |
| 6 | `pages/tipe-unit.html` | 4 tab tipe unit dengan **ilustrasi skematik denah SVG** & tabel perbandingan |
| 7 | `pages/fasilitas.html` | Fasilitas kawasan & tab kedekatan pendidikan, kesehatan, gaya hidup |
| 8 | `pages/skema.html` | Skema tunai keras, bertahap, KPR, kalkulator cicilan interaktif + preset listing, rincian biaya, FAQ accordion |
| 9 | `pages/galeri.html` | Galeri **tepat 14 foto unik** dengan filter kategori & **Lightbox interaktif** (keyboard arrows & Escape) |
| 10 | `pages/lokasi.html` | Peta OpenStreetMap Ciumbuleuit (demo), tabel jarak akses, alamat, formulir kunjungan kantor |

## Kuota Aset Foto

- Total foto di folder `assets/images/`: **tepat 14 file JPG unik** (tidak kurang, tidak lebih).
- Seluruh 14 foto tampil di `pages/galeri.html` serta terdistribusi kontekstual pada halaman lain.

## Cara Menjalankan di Lokal

1. Ekstrak `067_KotaKita_Realty_WEBSITE_FINAL.zip`.
2. Buka folder `KotaKita_Realty_WEBSITE/`.
3. Klik dua kali `index.html`, atau jalankan server lokal agar URL query dan navigasi lebih mulus:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Fitur Aktif (Frontend Statis) vs. Belum Aktif (Backend)

- **Aktif di sisi klien (browser):** bilingual ID/EN (`localStorage` key `kotakita_lang`), filter ganda katalog, tab unit/fasilitas/skema, kalkulator KPR interaktif, Lightbox 14 foto, validasi formulir survei & pembuat tautan ringkasan WhatsApp, navigasi mobile drawer, scroll reveal.
- **Belum aktif (membutuhkan backend):** penyimpanan database, pemesanan unit otomatis, pembayaran online, email transaksional, login/akun admin.
