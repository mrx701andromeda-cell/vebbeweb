# Kamar Kawan (D068) — Website Rumah Kos & Hunian Urban

Website statis multi-halaman (**HTML5, CSS3, JavaScript murni**) dwibahasa (**Bahasa Indonesia default / English**) untuk portofolio demo **VEBBEWEB — Business Web Professional**.

## Konsep Visual Unik D068
- **Bahasa visual:** High-contrast monochrome dengan aksen tunggal **Deep Teal** (`#0F4C4D`), dukungan bidang hangat **Raw Clay** (`#C7A58C`), dan kanvas **Cream** (`#F6F3EC`).
- **Komposisi:** Ritme diagonal (`clip-path`), panel foto bertumpuk (*overlapping frames*), potongan lengkung organik (*arch cutouts*), serta aksen siluet botani tipis.
- **Tipografi:** **Plus Jakarta Sans** (display & isi) dipasangkan dengan **IBM Plex Mono** (metadata, ukuran kamar, tabel tarif, dan angka tabular).
- **Logo:** Monogram arsitektural **KK** berbentuk lubang kunci lengkung di dalam persegi sudut terpotong (`favicon.svg`).

## Daftar 10 Halaman HTML
1. `index.html` — Beranda Kos (hero bertumpuk diagonal, strip spesifikasi, konsep hunian, 3 tipe kamar, fasilitas bersama, lokasi, slider testimoni, CTA survei, JSON-LD `LodgingBusiness`)
2. `pages/tentang.html` — Tentang Hunian (profil, filosofi, visi & prinsip pengelolaan)
3. `pages/tipe-kamar.html` — Tipe Kamar (filter kategori kamar & tabel perbandingan)
4. `pages/detail-kamar.html` — Detail Kamar (tab interaktif Deluxe / Standar / Studio, rincian perabot & deposit)
5. `pages/fasilitas-bersama.html` — Fasilitas Bersama (dapur, parkir beratap, Wi-Fi, laundry, ruang santai, keamanan)
6. `pages/harga-sewa.html` — Harga & Periode Sewa (tabel bulanan/6 bulan/12 bulan & kalkulator estimasi biaya + deposit)
7. `pages/lokasi-lingkungan.html` — Lokasi & Lingkungan (embed Google Maps Pogung Baru Yogyakarta & daftar jarak akses)
8. `pages/aturan-penghuni.html` — Aturan Penghuni (tata tertib & FAQ accordion interaktif)
9. `pages/galeri.html` — Galeri Hunian (filter kategori & Lightbox interaktif 6 foto dengan navigasi keyboard)
10. `pages/ketersediaan.html` — Ketersediaan Kamar (tabel status indikatif non-realtime, filter status, dan formulir konfirmasi survei -> ringkasan WhatsApp manual)

## Jumlah Aset Foto
Total **6 foto lokal** resolusi tinggi di `assets/images/` (berada di dalam batas konservatif ≤ 14 foto pada spesifikasi paket):
- `kamar-hero-facade.jpg`
- `kamar-suite-interior.jpg`
- `kamar-compact-studio.jpg`
- `kamar-bathroom-clean.jpg`
- `kamar-shared-kitchen.jpg`
- `kamar-courtyard-parking.jpg`

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP `068_KAMAR_KAWAN_WEBSITE_FINAL.zip`.
2. Buka folder `KAMAR_KAWAN_WEBSITE/`.
3. Klik dua kali `index.html` untuk pratinjau cepat, atau jalankan server lokal ringan (misalnya ekstensi **Live Server** di VS Code atau `python3 -m http.server 8080`).

## Catatan Fitur & Batasan Paket
- **Berjalan penuh di sisi klien:** Navigasi 10 halaman, switch bahasa ID/EN (`localStorage`), dropdown & drawer mobile, filter tipe kamar/galeri/status unit, tab detail kamar, kalkulator estimasi sewa & deposit, FAQ accordion, slider testimoni, Lightbox galeri, validasi formulir & tautan WhatsApp manual.
- **Memerlukan layanan eksternal / di luar cakupan paket:** Database inventori real-time, sistem booking otomatis, payment gateway, dashboard admin, akun penghuni, serta pengiriman formulir email otomatis ke server.
- Seluruh alamat (`Jl. Pogung Baru Blok C-14, Yogyakarta`), nomor WhatsApp (`+62 813-9080-6868`), harga, testimoni, dan status unit adalah **data demo portofolio**.
