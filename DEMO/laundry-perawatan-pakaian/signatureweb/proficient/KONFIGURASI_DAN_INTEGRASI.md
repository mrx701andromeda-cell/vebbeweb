# Konfigurasi & Integrasi — Bening Laundry (D095)

## 1. Integrasi WhatsApp (`wa.me`)
- Ubah `whatsappNumber` pada `assets/js/translations.js` menjadi nomor bisnis aktif tanpa `+`, spasi, atau tanda hubung (contoh: `6281234567890`).
- Pesan otomatis untuk tombol paket langganan dan ringkasan formulir otomatis menyesuaikan bahasa aktif (**ID** atau **EN**).

## 2. Formulir Pemesanan & Penjemputan
- Saat ini formulir di `pages/alur-pemesanan.html` dan `pages/pickup-delivery.html` berjalan **100% di sisi browser (frontend-only)**.
- Tidak ada data pengguna yang dikirim ke server atau disimpan ke database.
- Untuk menerima pesanan langsung ke email atau spreadsheet saat produksi, Anda dapat menghubungkan atribut `action` form ke layanan seperti Formspree, Getform, Netlify Forms, atau endpoint API backend milik Anda sendiri.

## 3. Google Maps Embed
- Lokasi saat ini pada `pages/pickup-delivery.html` mengarah ke area demo `Cipete Raya, Jakarta Selatan`.
- Ganti URL `iframe` dengan kode sematan resmi Google Maps usaha Anda (lihat Bagian 6 pada `README_PANDUAN_PENGGANTIAN.md`).

## 4. Publikasi ke Static Hosting
Karena seluruh aset menggunakan path relatif (`assets/...` dan `../assets/...`), folder `BENING_LAUNDRY_WEBSITE/` dapat langsung diunggah ke:
- **Netlify / Vercel / Cloudflare Pages** (unggah folder atau repositori tanpa perintah build)
- **cPanel / Shared Hosting** (salin seluruh *isi* folder `BENING_LAUNDRY_WEBSITE/` ke dalam `public_html/`)
- **GitHub Pages** (aktifkan publikasi dari root branch atau folder `/docs`)
