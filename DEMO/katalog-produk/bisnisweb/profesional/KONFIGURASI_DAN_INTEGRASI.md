# Konfigurasi & Integrasi — Pola & Bahan (D069)

Daftar seluruh nilai **demo/placeholder** yang perlu diganti serta panduan integrasi eksternal opsional sebelum situs dipublikasikan.

---

## 1. Daftar Placeholder Demo yang Wajib Diganti

| Item | Nilai Demo Saat Ini | Lokasi File |
| --- | --- | --- |
| Domain final | `https://GANTI_DENGAN_DOMAIN_FINAL` | Semua 10 HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `sitemap.xml`, `robots.txt` |
| Nomor WhatsApp | `6281311223344` | `assets/js/main.js`, seluruh tautan `wa.me/` di HTML |
| Telepon tampil | `+62 813-1122-3344` | Footer/kontak HTML, `assets/js/translations.js`, JSON-LD `@type: "Store"` |
| Email | `halo@poladanbahan.example` | Footer/kontak HTML, `assets/js/translations.js`, JSON-LD `@type: "Store"` |
| Alamat atelier | `Jl. Progo No. 14, Bandung Wetan, Bandung 40115` | `pages/pengiriman-pengembalian.html`, footer HTML, `assets/js/translations.js`, JSON-LD |
| Embed peta | OpenStreetMap Bandung demo (`<iframe>`) | `pages/pengiriman-pengembalian.html` |
| Harga, SKU, stok, promo, testimoni | Data fiktif katalog demo | HTML halaman katalog/detail/promo/unggulan & `assets/js/translations.js` |

---

## 2. Mengganti Nomor WhatsApp & Template Pesan

1. Cari dengan `Ctrl+F` string **`6281311223344`** di seluruh folder `Pola_dan_Bahan_WEBSITE/`.
2. Ganti dengan nomor WhatsApp bisnis format internasional tanpa tanda `+` atau spasi (contoh: `6281234567890`).
3. Untuk menyesuaikan format pesan draf otomatis dari form pemesanan, buka `assets/js/main.js` dan cari bagian `#pb-order-form` / `wa.me`.

---

## 3. Mengganti Peta Lokasi (OpenStreetMap / Google Maps)

Pada file **`pages/pengiriman-pengembalian.html`**, cari `iframe` OpenStreetMap demo (`Ctrl+F`: `openstreetmap.org`).
- **Opsi A — Tetap pakai OpenStreetMap (gratis, tanpa API key):** Buka `https://www.openstreetmap.org`, arahkan ke titik lokasi toko/atelier, klik *Share* → *HTML*, lalu tempel `src` iframe baru.
- **Opsi B — Ganti ke Google Maps Embed:** Buka Google Maps, cari lokasi Anda, klik *Bagikan* → *Sematkan peta*, salin tag `<iframe>`, lalu tempel menggantikan `<iframe>` lama dengan `class="map-embed"` dan `loading="lazy"`.
- Perbarui juga diagram denah akses **`assets/images/pb-14-atelier-map.svg`** jika Anda ingin ilustrasi rute menampilkan patokan lokal sebenarnya.

---

## 4. Integrasi Form Backend (Opsional)

Saat ini form `#pb-order-form` di `pages/panduan-pemesanan.html` bekerja **frontend-only** (membuka WhatsApp dengan draf pesan). Jika ingin data tersimpan ke email/CRM tanpa membangun server sendiri:
- **Formspree / Netlify Forms / Basin / Web3Forms:** Tambahkan atribut `action="https://ENDPOINT_ANDA"` dan `method="POST"` pada tag `<form id="pb-order-form">`, lalu sesuaikan event handler `submit` di `assets/js/main.js` agar mengirim via `fetch()` atau submit native.
- **Backend sendiri (Node.js / PHP / Go):** Kirim payload JSON via `POST /api/inquiry` dengan validasi sisi server, rate-limiting, dan proteksi spam (honeypot / Turnstile).

---

## 5. Analitik & Search Console (Opsional)

Paket ini **tidak menyertakan** skrip pelacakan pihak ketiga secara default demi privasi dan kebersihan beban halaman.
- Jika ingin memasang **Google Analytics 4** atau **Plausible**, tambahkan skrip resmi dari penyedia tepat sebelum `</head>` pada ke-10 file HTML.
- Untuk verifikasi **Google Search Console**, tempel meta tag verifikasi `<meta name="google-site-verification" content="KODE_ANDA" />` sebelum `</head>` di `index.html`, lalu daftarkan URL `https://domain-anda.com/sitemap.xml`.

---

## 6. Sitemap & Robots.txt

Setelah mengganti domain pada seluruh HTML:
1. Buka **`sitemap.xml`**, ganti semua `https://GANTI_DENGAN_DOMAIN_FINAL` dengan domain produksi Anda (termasuk `https://` tanpa garis miring ganda).
2. Buka **`robots.txt`**, ganti `Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml` menjadi domain produksi Anda.
