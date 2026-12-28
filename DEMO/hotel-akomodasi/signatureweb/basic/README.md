# Nirmala Inn — Website Hotel & Akomodasi (D075 · Signature Web Basic)

Paket situs web statis murni (**HTML, CSS, JavaScript**) untuk **Nirmala Inn** — hotel butik modern bernuansa **Cobalt, Cloud White, dan Graphite** dengan tata letak **Modular Bento Dashboard**, label kapsul bulat, serta tipografi **`Playfair Display` + `Manrope`**. Tanpa framework atau bundler sehingga dapat langsung dibuka, disunting, dan diunggah ke hosting statis mana pun.

## Struktur Folder Aktual
```text
NIRMALA_INN_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── translations.js
│   │   └── main.js
│   ├── icons/
│   │   ├── whatsapp.svg
│   │   └── arrow-up.svg
│   └── images/
│       ├── 01-hero-hotel-lobby.jpg
│       ├── 02-room-deluxe-king.jpg
│       ├── 03-room-twin-city.jpg
│       ├── 04-room-executive-suite.jpg
│       ├── 05-room-family-corner.jpg
│       ├── 06-facility-rooftop-pool.jpg
│       ├── 07-facility-restaurant-dining.jpg
│       ├── 08-facility-spa-lounge.jpg
│       ├── 09-facility-fitness-gym.jpg
│       └── 10-facility-meeting-hall.jpg
└── pages/
    ├── tentang-hotel.html
    ├── tipe-kamar.html
    ├── detail-kamar.html
    ├── fasilitas-hotel.html
    ├── restoran-dining.html
    ├── paket-menginap.html
    └── pengalaman-aktivitas.html
```

## Daftar 8 Halaman & Pemetaan Menu (6 Menu Utama)
1. `index.html` — **Beranda** (Hero bento dashboard, sorotan 4 kamar, presentasi fasilitas, galeri mozaik interaktif, catatan tamu contoh, peta lokasi & formulir permintaan reservasi demo).
2. `pages/tentang-hotel.html` — **Jelajah → Tentang Hotel** (Profil, cerita properti, visi, misi, nilai utama, keunggulan lokasi demo).
3. `pages/tipe-kamar.html` — **Kamar → Tipe Kamar** (Katalog 4 kategori kamar dengan filter kapsul: Semua / King / Twin / Suite).
4. `pages/detail-kamar.html` — **Kamar → Detail Kamar** (Selector interaktif 4 kamar via `?room=`, foto Lightbox, fasilitas, kebijakan contoh, simulator estimasi malam & tambahan opsional dengan handoff WhatsApp).
5. `pages/fasilitas-hotel.html` — **Fasilitas → Fasilitas Hotel** (Grid bento fasilitas dengan filter kategori: Kolam/Spa/Gym, Restoran, Acara & Parkir).
6. `pages/restoran-dining.html` — **Fasilitas → Restoran & Dining** (Biru Bistro & Resto dengan tab waktu makan: Sarapan, Makan Siang, Makan Malam & Minuman, jam layanan, dan room service 24 jam).
7. `pages/paket-menginap.html` — **Paket** (4 paket menginap demo lengkap dengan benefit, periode berlaku, syarat & tombol tanya WA).
8. `pages/pengalaman-aktivitas.html` — **Jelajah → Pengalaman & Aktivitas** (Aktivitas dalam properti & sekitar Bandung, layanan tambahan, accordion FAQ, peta & formulir kontak `#kontak`).

## Status Fitur
- **Aktif penuh di frontend:** Navigasi kapsul sticky + dropdown + drawer mobile, switcher dwibahasa **ID / EN** (`localStorage`), filter kamar & fasilitas, selector detail kamar + kalkulator estimasi malam demo, tab menu restoran, Lightbox galeri keyboard (`Escape`, `ArrowLeft`, `ArrowRight`), accordion FAQ, validasi formulir permintaan reservasi + ringkasan handoff WhatsApp, tombol kembali ke atas, dan floating WhatsApp.
- **Memerlukan data/layanan eksternal sebelum produksi:** Sistem booking & payment gateway otomatis (tidak termasuk paket), pengiriman email/database formulir, nomor WhatsApp/telepon/email resmi, alamat & tautan Google Maps resmi, domain kanonis final, serta penggantian seluruh tarif, menu, dan ulasan contoh.

## Cara Menjalankan Secara Lokal
- Cepat: buka `index.html` langsung di browser modern.
- Direkomendasikan (agar `localStorage` & parameter `?room=` berjalan optimal):
  ```bash
  python3 -m http.server 8080
  ```
  lalu akses `http://localhost:8080`.
