# Konfigurasi & Integrasi — Nusaforma (D049)

Panduan singkat untuk mengganti nilai konfigurasi demo dan menghubungkan integrasi eksternal saat situs siap dipublikasikan.

## 1. Nomor WhatsApp & Teks Pra-Isi
- **File JS:** `assets/js/main.js` → ubah konstanta `WA_NUMBER = '6281100000490';` (gunakan format kode negara tanpa `+`, spasi, atau tanda hubung).
- **Teks pra-isi ID/EN:** `assets/js/translations.js` → kunci `wa_prefill_base` dan `footer_phone`.
- **Fallback HTML statis:** Ganti kemunculan `https://wa.me/6281100000490` dan `+62 811 0000 0490 (Demo)` di seluruh 8 file HTML.

## 2. Domain Resmi (`https://nusaforma-demo.id/`)
Saat domain produksi sudah aktif, lakukan pencarian & penggantian `https://nusaforma-demo.id` ke domain asli (contoh `https://nusaforma.co.id`) pada:
- `index.html` dan 7 file di `pages/` (`canonical`, `og:url`, `og:image`, `twitter:image`, dan URL di dalam `application/ld+json`).
- `sitemap.xml` (seluruh tag `<loc>`).
- `robots.txt` (baris `Sitemap:`).

## 3. Peta Lokasi Kantor (OpenStreetMap & Google Maps)
Buka `pages/portofolio.html`, cari (`Ctrl+F`): `openstreetmap.org/export/embed.html`:
- Ubah parameter `bbox=lon_min%2Clat_min%2Clon_max%2Clat_max` dan `marker=lat%2Clon` sesuai koordinat kantor asli.
- Perbarui tautan tombol **Buka Google Maps** (`https://maps.google.com/?q=-6.2995,106.8280`) dengan koordinat yang sama.
- Perbarui juga alamat, jam operasional, email (`halo@nusaforma-demo.id`), dan akun Instagram demo (`@nusaforma.demo`) di `translations.js` dan HTML.

## 4. Formulir Konsultasi (`#nf-inquiry-form`)
Saat ini formulir pada `pages/portofolio.html` berjalan **100% frontend-only** (membuat pratinjau pesan dan tautan `wa.me` tanpa menyimpan data ke database).
Jika Anda ingin mengirim data ke email/server:
- Tambahkan atribut `action="https://formspree.io/f/KODE_ANDA" method="POST"` (atau endpoint backend Anda sendiri) pada `<form id="nf-inquiry-form">`, dan tambahkan atribut `name="..."` pada input `#nf-name`, `#nf-contact`, `#nf-service`, serta `#nf-notes`.
- Sesuaikan handler `submit` di `initInquiry()` pada `assets/js/main.js` agar memanggil `fetch()` atau membiarkan submit standar berjalan.

## 5. Tema Warna & Tipografi
Seluruh warna utama berada di awal file `assets/css/style.css` pada blok `:root`:
- `--cobalt: #174AE6;` (aksen utama)
- `--cobalt-deep: #0F35B2;` (hover & teks kontras tinggi)
- `--cloud: #F4F6FA;` (latar halaman)
- `--graphite: #161B23;` (footer, kartu gelap, teks heading)

## 6. Deployment Hosting Statis
Paket `NUSAFORMA_WEBSITE/` tidak memerlukan proses *build*. Cukup unggah seluruh isinya (dengan `index.html` berada di root hosting) ke:
- **Netlify / Vercel / Cloudflare Pages** (drag-and-drop folder atau repositori statis, build command kosong).
- **GitHub Pages** (branch `main`, folder root).
- **cPanel / Hosting biasa** (unggah ke `public_html/`).
