# Pacu Rental — Website Multi-Page (Signature Web Professional D100)

Website demo statis **12 halaman terpisah** untuk **Pacu Rental** yang difokuskan **khusus layanan Rental Mobil** (kategori: Mobil Kompak, SUV & MPV, Eksekutif & VIP) dengan dukungan penuh dua bahasa (**Bahasa Indonesia** sebagai default dan **Bahasa Inggris**).

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP hingga muncul folder `Pacu_Rental_WEBSITE/`.
2. Klik dua kali `index.html` untuk membuka langsung di browser modern (Chrome, Edge, Safari, Firefox), **atau** jalankan server lokal ringan (disarankan agar query `?unit=` dan histori bekerja optimal):
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - VS Code: gunakan ekstensi *Live Server* pada `index.html`.
3. Seluruh tautan menggunakan path relatif sehingga website tetap berfungsi saat folder dipindahkan.

## Daftar 12 Halaman & Pemetaan Menu
| No | Nama Halaman | Lokasi File | Grup Menu |
|----|--------------|-------------|-----------|
| 01 | Beranda Rental | `index.html` | Menu Utama |
| 02 | Tentang Rental | `pages/tentang.html` | Menu Utama |
| 03 | Katalog Mobil | `pages/katalog-kendaraan.html` | Dropdown Armada |
| 04 | Detail Mobil | `pages/detail-kendaraan.html` | Dropdown Armada |
| 05 | Paket Sewa | `pages/paket-sewa.html` | Menu Utama |
| 06 | Syarat Penyewaan | `pages/syarat-penyewaan.html` | Dropdown Informasi |
| 07 | Layanan Antar-Jemput | `pages/antar-jemput.html` | Dropdown Informasi |
| 08 | Panduan Penyewaan | `pages/panduan-penyewaan.html` | Dropdown Informasi |
| 09 | Asuransi & Keamanan | `pages/asuransi-keamanan.html` | Dropdown Informasi |
| 10 | Area Layanan | `pages/area-layanan.html` | Dropdown Informasi |
| 11 | Galeri Armada | `pages/galeri-armada.html` | Dropdown Armada |
| 12 | Testimoni | `pages/testimoni.html` | Menu Utama |

## Aset Foto Lokal (Total: tepat 18 file unik — sesuai batas maksimal paket 18 foto)
Seluruh gambar merupakan aset lokal khusus mobil (eksterior, interior, dan layanan) di `assets/images/`:
- `hero-fleet.jpg` (`1376×768`) — Hero utama (SUV hitam matte) & galeri
- `car-city-hatchback.jpg` (`1200×896`) — Hatchback Kota Otomatis
- `car-compact-suv.jpg` (`1200×896`) — SUV Kompak Crossover
- `car-family-mpv.jpg` (`1200×896`) — SUV MPV Keluarga 7 Kursi
- `car-adventure-suv.jpg` (`1200×896`) — SUV Touring 4x4 Diesel
- `car-executive-sedan.jpg` (`1200×896`) — Sedan Eksekutif Hitam
- `car-ev-sedan.jpg` (`1200×896`) — Sedan Listrik Modern
- `car-mpv-minivan.jpg` (`1200×896`) — MPV Eksekutif VIP 7 Kursi & halaman Antar-Jemput
- `car-interior-cabin.jpg` (`1200×896`) — Interior kabin (halaman Tentang & galeri)
- `car-chauffeur-pickup.jpg` (`1200×896`) — Penjemputan dengan pengemudi (halaman Antar-Jemput & galeri)
- `car-inspection-check.jpg` (`1200×896`) — Inspeksi armada pra-sewa (halaman Asuransi & Keamanan & galeri)
- `car-key-handover.jpg` (`1200×896`) — Serah terima kunci & dokumen (halaman Panduan & galeri)
- `car-rear-lounge.jpg` (`1200×896`) — Kabin belakang captain seat VIP (halaman Paket Sewa & galeri)
- `car-luggage-trunk.jpg` (`1200×896`) — Kapasitas bagasi siap wisata (halaman Paket Sewa & galeri)
- `car-wedding-sedan.jpg` (`1200×896`) — Sedan pernikahan & acara khusus (halaman Testimoni & galeri)
- `car-coastal-drive.jpg` (`1200×896`) — Rute wisata luar kota (halaman Area Layanan & galeri)
- `car-ev-charging.jpg` (`1200×896`) — Kesiapan pengisian daya mobil listrik (halaman Syarat & galeri)
- `car-fleet-lineup.jpg` (`1200×896`) — Deretan kelas armada (halaman Tentang & galeri)

## Fitur Frontend yang Sudah Berfungsi
- Navigasi sticky multi-page dengan dropdown desktop, penanda halaman aktif, dan drawer mobile lengkap.
- Pengalih bahasa **ID / EN** terhubung ke `localStorage` (`pacu_rental_lang`) sehingga konsisten di seluruh 12 halaman dan saat dimuat ulang.
- Filter kelas mobil (**Mobil Kompak / SUV & MPV / Eksekutif & VIP**), filter transmisi, dan pengurutan harga pada katalog (7 unit mobil).
- Halaman detail mobil dinamis (`?unit=...`) beserta pemilih cepat antar-unit dan tautan WhatsApp kontekstual.
- Tab paket sewa (Harian/Mingguan/Bulanan) dan **kalkulator estimasi biaya demo** termasuk opsi pengemudi.
- Tab persyaratan sewa (SIM A & aturan kabin), accordion FAQ, dan tab zona area layanan dengan embed Google Maps.
- Galeri interaktif **18 foto mobil, interior & layanan** dengan filter kelas dan **Lightbox** layar penuh (panah keyboard & `Esc`).
- Slider testimoni interaktif dan direktori testimoni dengan filter kelas mobil.
- Formulir permintaan antar-jemput dengan validasi sisi klien dan ringkasan siap diteruskan ke WhatsApp.
- Tombol WhatsApp mengambang & tombol Kembali ke Atas.

## Dokumentasi Lengkap Lainnya di Root Folder
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti konten, kontak, foto, dan kode SEO HTML aktual per halaman.
- `README_TEKNIS.md` — Peta struktur folder teknis, arsitektur CSS/JS, dan cara publikasi.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum go-live.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status seluruh integrasi eksternal dan langkah aktivasi.
