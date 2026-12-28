# README TEKNIS — KIRANA LODGING (D063)

## 1. Peta Struktur Folder Aktual
```text
Kirana_Lodging_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── kamar.html
│   ├── detail-kamar.html
│   ├── fasilitas.html
│   ├── restoran.html
│   ├── paket.html
│   ├── pengalaman.html
│   ├── galeri.html
│   └── penawaran.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   └── images/
│       ├── 01-hero-facade.jpg
│       ├── 02-lobby-reception.jpg
│       ├── 03-deluxe-king.jpg
│       ├── 04-superior-twin.jpg
│       ├── 05-executive-suite.jpg
│       ├── 06-family-suite.jpg
│       ├── 07-hotel-bathroom.jpg
│       ├── 08-swimming-pool.jpg
│       ├── 09-restaurant-dining.jpg
│       ├── 10-breakfast-spread.jpg
│       ├── 11-lounge-bar.jpg
│       ├── 12-spa-wellness.jpg
│       ├── 13-fitness-gym.jpg
│       └── 14-meeting-room.jpg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Fungsi File Utama
- `assets/css/style.css` — seluruh token warna v3 (porcelain `#FAF8F4`, travertine stone `#EFEBE3`, midnight ink `#141413`, sienna `#8E4A32`), tipografi (`Italiana` + `Manrope`), split grand-hotel masthead, asymmetric magazine cover hero, interactive Room Chapter Stage, folio band monokrom, footer monumental lookbook, Lightbox, modal, drawer mobile, dan aturan `prefers-reduced-motion`.
- `assets/js/translations.js` — menyimpan `KIRANA_CONFIG` (kontak demo & domain), `KIRANA_ROOMS` (data 4 kamar), serta kamus lengkap `KIRANA_I18N.id` dan `KIRANA_I18N.en`.
- `assets/js/main.js` — logika interaktif tanpa library eksternal (bilingual switcher, sticky masthead, mobile drawer, Room Chapter Stage interaktif, filter, tabs, akordeon, slider, Lightbox, copy promo, modal ketersediaan, form detail kamar, WA builder, Back to Top, scroll reveal, fallback gambar).
- `favicon.svg` — ikon SVG open double-portal archway tanpa bingkai kotak (`#141413` dan `#8E4A32` di atas `#FAF8F4`).
- `sitemap.xml` & `robots.txt` — file Technical SEO standar dengan placeholder domain `kiranalodging-demo.example`.

## 3. Dependensi Eksternal
- **Google Fonts:** `Italiana` (400) dan `Manrope` (300–700). Fallback font sistem sudah tersedia jika offline.
- **Google Maps Embed:** `iframe` peta lokasi demo di `index.html`.
- Tidak ada package NPM, framework JS, atau proses build wajib.

## 4. Sumber Foto Demo (`assets/images/`)
Seluruh 14 file gambar disimpan lokal (diunduh dari Unsplash CDN bebas lisensi saat pembuatan demo; wajib ditinjau/diganti dengan foto resmi properti pelanggan sebelum penggunaan komersial):
- `01-hero-facade.jpg`: `https://images.unsplash.com/photo-1564501049412-61c2a3083791`
- `02-lobby-reception.jpg`: `https://images.unsplash.com/photo-1542314831-068cd1dbfeeb`
- `03-deluxe-king.jpg`: `https://images.unsplash.com/photo-1611892440504-42a792e24d32`
- `04-superior-twin.jpg`: `https://images.unsplash.com/photo-1595576508898-0ad5c879a061`
- `05-executive-suite.jpg`: `https://images.unsplash.com/photo-1590490360182-c33d57733427`
- `06-family-suite.jpg`: `https://images.unsplash.com/photo-1591088398332-8a7791972843`
- `07-hotel-bathroom.jpg`: `https://images.unsplash.com/photo-1584622650111-993a426fbf0a`
- `08-swimming-pool.jpg`: `https://images.unsplash.com/photo-1571896349842-33c89424de2d`
- `09-restaurant-dining.jpg`: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4`
- `10-breakfast-spread.jpg`: `https://images.unsplash.com/photo-1504754524776-8f4f37790ca0`
- `11-lounge-bar.jpg`: `https://images.unsplash.com/photo-1514933651103-005eec06c04b`
- `12-spa-wellness.jpg`: `https://images.unsplash.com/photo-1544161515-4ab6ce6db874`
- `13-fitness-gym.jpg`: `https://images.unsplash.com/photo-1740895307920-0ba63bffc1c9`
- `14-meeting-room.jpg`: `https://images.unsplash.com/photo-1431540015161-0bf868a2d407`

## 5. Cara Mengemas Ulang ZIP di Lokal
Jalankan dari folder induk tempat `Kirana_Lodging_WEBSITE/` berada:
```bash
zip -r 063_Kirana_Lodging_WEBSITE_FINAL.zip Kirana_Lodging_WEBSITE -x "*.DS_Store" "*__MACOSX*"
```

## 6. Cara Publikasi (Deploy)
Karena situs ini 100% statis:
- **cPanel / Shared Hosting:** Upload seluruh isi folder `Kirana_Lodging_WEBSITE/` ke `public_html/`.
- **Netlify / Cloudflare Pages / Vercel:** Drag-and-drop folder `Kirana_Lodging_WEBSITE/` tanpa build command.
- **Konversi WebP (opsional):** Seluruh file `.jpg` dapat dikonversi ke `.webp` lalu sesuaikan ekstensi pada HTML dan `translations.js`.

## 7. Batasan Teknis yang Diketahui
- Pergantian bahasa ID/EN dilakukan di sisi klien pada URL yang sama (bukan dua folder terpisah).
- Formulir reservasi & cek ketersediaan tidak terhubung ke backend/database maupun payment gateway.
- Data harga, ulasan, alamat, dan kontak adalah contoh demo.
