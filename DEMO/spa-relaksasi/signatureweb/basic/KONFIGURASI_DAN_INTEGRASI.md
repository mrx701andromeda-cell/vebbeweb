# Konfigurasi & Integrasi — Sukha House (D084)

## 1. Nomor WhatsApp & Kontak Bisnis
Buka `assets/js/data.js`, ubah bagian `CONFIG`:
- `whatsappNumber`: format internasional tanpa `+` atau spasi (contoh: `'6281234567890'`).
- `whatsappDisplay`: format tampilan di UI.
- `email`: alamat email bisnis aktif.
- `addressId` / `addressEn`: alamat asli spa.

Ubah juga tampilan teks statis kontak pada `assets/js/translations.js` (kunci `res.infoAddr`, `res.infoHours`, `res.infoWa`, `res.infoEmail`) dan teks footer/tautan `href="https://wa.me/..."` pada semua 8 file HTML.

## 2. Google Maps Embed
Pada `pages/paket.html`, cari tag `<iframe` di dalam `.map-box`:
Ganti nilai `src` dengan tautan *Embed a map* asli dari Google Maps bisnis Anda.

## 3. Domain Produksi (SEO & Sitemap)
Setelah domain asli aktif (misal `https://sukhahouse.id`):
1. Ganti seluruh `https://sukhahouse.demo` di semua 8 file HTML (`canonical`, `og:url`, `og:image`, dan JSON-LD `DaySpa`).
2. Perbarui URL di `sitemap.xml` dan `robots.txt`.

## 4. Formulir Reservasi
Secara bawaan, formulir di `pages/paket.html#reservasi` bekerja **100% di sisi klien** (memvalidasi isian lalu menyusun tautan draf WhatsApp `https://wa.me/...`). Website ini tidak memiliki backend, server email, atau database. Jika suatu saat Anda membutuhkan penyimpanan jadwal otomatis, sambungkan endpoint form ke layanan pilihan Anda (misalnya Formspree, Google Apps Script, atau backend khusus).
