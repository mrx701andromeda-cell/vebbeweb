# Peta Rasa Travel — Website Statis Multipage (D077)

Website multipage statis murni (**HTML, CSS, JavaScript**) untuk **Peta Rasa Travel** (kategori **Travel & Wisata**, paket **Signature Web Basic**).

## Identitas Visual
- **Bahasa visual:** Neo-brutalist digital (sudut tegas, garis tepi espresso `2px`, bayangan solid offset, asimetri terkendali).
- **Motif khas:** Bingkai foto arsitektural melengkung (`arch-frame`), strip kategori horizontal, lapisan panel detail bertumpuk, dan tekstur kertas tipis.
- **Palet warna:** Moss Green (`#3F5A36`), Oat (`#EDE6D6` / `#F7F3E9`), Espresso (`#231A14`).
- **Tipografi:** `Archivo` (judul/brand), `DM Sans` (teks isi), `IBM Plex Mono` (metadata numerik & indeks).

## Struktur 8 Halaman HTML & Pemetaan Menu
| No | File | Fungsi | Menu Utama | Foto Statis (`<img>`) |
|----|------|--------|------------|-----------------------|
| 1 | `index.html` | Beranda Travel: hero lengkung, strip kategori horizontal, paket unggulan bertumpuk, sorotan destinasi | Beranda | 1 (`01-hero-archipelago-coast.jpg`) |
| 2 | `pages/tentang-operator.html` | Profil operator, cerita, spesialisasi, tim contoh, & peta kantor demo | Tentang | 1 (`08-about-travel-journal.jpg`) |
| 3 | `pages/destinasi-wisata.html` | Katalog 6 destinasi dengan filter kategori & Lightbox | Destinasi | 6 (`02`–`07`) |
| 4 | `pages/detail-destinasi.html` | Lembar detail dinamis (`?slug=...`), akses, aktivitas, tips | (Tautan kartu) | 0 statis (slot JS `#dest-img-slot`) |
| 5 | `pages/paket-perjalanan.html` | Daftar 4 paket dengan filter durasi, termasuk/tidak termasuk, syarat | Paket | 0 statis (poster tipografi) |
| 6 | `pages/detail-paket.html` | Itinerary harian (accordion), rincian paket, formulir draft WhatsApp | (Tautan kartu) | 0 statis (slot JS `#pkg-img-slot`) |
| 7 | `pages/aktivitas-pengalaman.html` | 4 tab aktivitas lapangan & tabel jadwal | Aktivitas | 1 (`09-activity-snorkeling-reef.jpg`) |
| 8 | `pages/transportasi-akomodasi.html` | Kelas akomodasi, tabel transportasi, FAQ logistik | Transportasi | 1 (`10-stay-eco-lodge.jpg`) |

**Total aset gambar lokal di `assets/images/`:** 10 file JPEG unik (1:1 dengan 10 tag `<img>` statis).

## Fitur Berfungsi (Frontend Statis)
- Pengalih bahasa **Indonesia (ID — default)** / **English (EN)** tersimpan di `localStorage` (`peta_rasa_lang`).
- Navigasi sticky, penanda halaman aktif (`aria-current="page"`), dan menu mobile drawer.
- Strip kategori horizontal di Beranda & filter kategori destinasi (`Semua`, `Bahari`, `Pegunungan`, `Budaya`, `Kuliner`).
- Filter durasi paket (`Semua Durasi`, `2–3 Hari`, `4–5 Hari`).
- Halaman detail dinamis (`detail-destinasi.html?slug=...` dan `detail-paket.html?id=...`).
- Galeri interaktif **Lightbox**, **Tab** aktivitas, **Accordion** itinerary harian & FAQ logistik.
- Validasi formulir konsultasi sisi klien yang menyiapkan tautan pesan `wa.me` (tidak mengirim/menyimpan ke database).
- Integrasi embed & tautan Google Maps (lokasi contoh Prawirotaman, Yogyakarta).
- Tombol WhatsApp mengambang & Kembali ke Atas.

## Fitur yang Membutuhkan Layanan Eksternal / Tidak Termasuk
- Booking/reservasi otomatis, payment gateway, dashboard admin, login pengguna, CMS/blog dinamis, database.
- Formulir tidak terhubung ke backend/email server.

## Sumber Aset Foto
- `01-hero-archipelago-coast.jpg`, `02-dest-raja-ampat-lagoon.jpg`, `03-dest-dieng-highlands.jpg`, `04-dest-jogja-heritage.jpg`, `08-about-travel-journal.jpg`, `10-stay-eco-lodge.jpg`: aset editorial lokal yang dibuat khusus untuk demo ini.
- `05-dest-tanah-lot-coast.jpg`, `06-dest-bedugul-lake.jpg`, `07-dest-culinary-trail.jpg`, `09-activity-snorkeling-reef.jpg`: diunduh lokal dari Unsplash (verifikasi lisensi penggunaan komersial sebelum rilis produksi pelanggan).

## Cara Menjalankan Demo Secara Lokal
1. Ekstrak folder `PETA_RASA_TRAVEL_WEBSITE/`.
2. Buka `index.html` langsung di browser modern, **atau** jalankan server lokal agar parameter URL/peta optimal:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080/index.html`
   - VS Code: gunakan ekstensi **Live Server**.
