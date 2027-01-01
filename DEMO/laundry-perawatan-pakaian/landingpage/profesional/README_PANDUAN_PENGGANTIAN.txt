PANDUAN PENGGANTIAN KONTEN — CERAH LAUNDRY
=========================================

1. NAMA BRAND, ALAMAT & KONTAK
   Buka index.html lalu cari teks:
   - "CERAH LAUNDRY" -> ganti dengan nama usaha Anda
   - "Jl. Kemuning Raya No. 18 (Contoh Alamat)" -> ganti alamat asli
   - "halo@cerahlaundry.example" -> ganti email resmi
   - "6281234567890" -> ganti nomor WhatsApp (tanpa +, tanpa spasi)

2. HARGA & LAYANAN
   Buka assets/js/script.js bagian `var services = [...]`.
   Sesuaikan `name`, `price`, `unit`, `min`, `time`, dan `desc`.
   Ongkir gratis minimal transaksi (Rp40.000) dan biaya jemput (Rp8.000)
   berada pada fungsi `updateEstimate()`.

3. GAMBAR & FOTO
   Ganti file di folder assets/images/*.webp dengan foto asli Anda
   (gunakan nama file yang sama atau perbarui path di index.html & script.js).
   Disarankan format WebP lebar 760–860 px agar hosting tetap ringan.

4. SLOT VIDEO
   Dua slot video bersifat lazy-load (tidak memuat iframe berat saat halaman dibuka).
   Saat tayang, Anda dapat mengganti gambar di dalam `#video-modal` dengan
   embed iframe YouTube/Vimeo resmi usaha Anda.

5. ULASAN, PROMO & FAQ
   Edit array `reviews` di script.js serta blok `#promo` dan `#faq-ketentuan`
   di index.html.
