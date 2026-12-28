# Checklist Sebelum Publikasi — Paviliun Tujuh

Periksa seluruh item berikut sebelum mengunggah website ke hosting produksi dan mendaftarkannya ke mesin pencari.

## A. Konten & Identitas Demo
- [ ] Seluruh label `(Demo)` telah dihapus atau diganti data asli.
- [ ] Nama alamat, kode pos, dan koordinat peta sudah sesuai lokasi fisik rumah kos.
- [ ] Nomor WhatsApp (`628...`), surel, Instagram, dan TikTok sudah diganti milik pengelola resmi.
- [ ] Harga sewa bulanan, triwulanan, tahunan, biaya parkir, laundry, serta deposit sudah diperbarui di `assets/js/translations.js` dan diverifikasi di `pages/harga-sewa.html` + kalkulator `pages/detail-kamar.html`.
- [ ] Testimoni contoh pada `index.html` dan `translations.js` sudah diganti testimoni asli yang mendapat izin penghuni.
- [ ] Seluruh 12 foto `.webp` sudah menampilkan foto asli Paviliun Tujuh (total tetap tidak melebihi batas 12 foto paket).
- [ ] Status ketersediaan unit, jam bertamu, jam hening, dan ketentuan merokok/hewan peliharaan sudah sesuai tata tertib pengelola.

## B. SEO & Metadata
- [ ] Semua placeholder `https://paviliuntujuh.example` telah diganti ke domain `https://` produksi di **seluruh 8 file HTML**, `sitemap.xml`, `robots.txt`, dan `assets/js/translations.js`.
- [ ] Tag `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:image`, `twitter:image`, dan `JSON-LD` sudah dicek di ke-8 halaman (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] Pastikan file gambar `og:image` dapat diakses publik melalui HTTPS.

## C. Pengujian Fungsional & Responsivitas
- [ ] Buka seluruh 8 halaman di desktop (1280 px+), tablet (768 px), dan HP (390 px); pastikan tidak ada overflow horizontal.
- [ ] Uji pengalih bahasa **ID / EN** di setiap halaman dan pastikan pilihan tetap bertahan saat berpindah halaman atau *refresh*.
- [ ] Uji filter kamar di `pages/tipe-kamar.html`.
- [ ] Uji pemilih kamar (`?room=...`), pergantian foto, dan kalkulator estimasi sewa di `pages/detail-kamar.html`.
- [ ] Uji galeri 12 foto & Lightbox (klik gambar, Next/Prev, Arrow keys, `Escape`) di `index.html` dan `pages/fasilitas-bersama.html`.
- [ ] Uji FAQ Accordion dan validasi formulir survei di `pages/aturan-penghuni.html`, termasuk tautan WhatsApp yang dihasilkan.
- [ ] Uji tombol `Kembali ke atas`, drawer mobile, tautan Google Maps, serta footer di semua halaman.

## D. Hosting & SSL
- [ ] Pastikan SSL/HTTPS aktif dan domain non-HTTPS dialihkan otomatis ke HTTPS.
- [ ] Kirim `sitemap.xml` ke Google Search Console setelah website live.
- [ ] Pastikan tidak ada file backup, folder sementara, atau skrip audit yang ikut terunggah ke server produksi.
