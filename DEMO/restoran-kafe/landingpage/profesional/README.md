# SORE & SEDUH — Restoran & Kafe / Landing Page Professional

Proyek website statis one-page untuk demo kategori **02 — Restoran & Kafe** VEBBEWEB.

## Struktur proyek

```text
vebbeweb-restoran-kafe-professional/
├── index.html                 # Semua section one-page, metadata, Schema.org
├── styles.css                 # Desain, responsive breakpoints, animasi
├── script.js                  # Interaksi vanilla JavaScript
├── robots.txt                 # Aturan crawler (ganti domain)
├── sitemap.xml                # Sitemap satu halaman (ganti domain)
├── .nojekyll
├── README.md
└── assets/
    ├── favicon.svg
    └── images/                 # 9 foto lokal khusus restoran/kafe
        └── IMAGE-SOURCES.txt
```

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` dengan browser modern.
3. Tidak perlu npm, Node.js, Vite, React, build step, atau database.

## Fitur yang diimplementasikan
- One-page, maksimal 8 tautan navigasi utama (7 menu utama).
- Bahasa Indonesia default dan English; teks konten, navigasi, tombol, form, dan pesan validasi ikut berganti.
- Layout responsif untuk desktop, tablet, dan ponsel.
- Sticky navigation, mobile menu, smooth anchor scrolling, reveal animation, micro-interactions.
- Hero, profil, menu, keunggulan/pengalaman, galeri, testimonial slider, FAQ accordion, CTA, kontak, footer.
- Filter menu interaktif, Lightbox galeri, slider testimoni, formulir reservasi dengan validasi.
- Tombol WhatsApp melayang, CTA kontekstual, tombol kembali ke atas.
- Google Maps embed (lokasi contoh area Seminyak, Bali).
- SEO dasar: title, description, canonical placeholder, Open Graph, heading, alt text, favicon, sitemap, robots, JSON-LD Restaurant schema.
- Foto disimpan lokal di `assets/images/`; halaman tidak memerlukan CDN foto eksternal.

## Penyesuaian wajib sebelum publikasi
Cari dan ganti data contoh berikut di `index.html`, `script.js`, `robots.txt`, dan `sitemap.xml`:
- Nama brand, profil, menu, harga, alamat, jam operasional, dan informasi kontak.
- Nomor WhatsApp `6281234567890` (format internasional tanpa tanda +).
- `https://example.com/` dengan domain final.
- Lokasi Google Maps area Seminyak dengan alamat bisnis sebenarnya.
- Foto / teks / harga yang tidak sesuai bisnis nyata.

## Batas fungsionalitas dan integrasi
- Form reservasi divalidasi di browser lalu membuka WhatsApp dengan detail pesan. Tidak menyimpan reservasi di database dan tidak mengonfirmasi ketersediaan meja secara real-time.
- Google Maps memakai lokasi contoh, bukan alamat bisnis terverifikasi.
- Video embed tidak dipasang karena materi video bisnis belum tersedia; spesifikasi paket mengizinkan maksimal dua video, bukan mewajibkan dua video.
- Domain `.com` tidak disertakan. Hosting mengikuti ketentuan penyedia hosting yang dipilih.
- Google Fonts dan Google Maps memerlukan koneksi internet; semua foto website tersedia lokal.

## Aset visual
Sembilan foto restoran/kafe dalam folder `assets/images/` dibuat khusus untuk demo ini menggunakan generasi gambar AI. File `IMAGE-SOURCES.txt` berisi catatan asal aset.
