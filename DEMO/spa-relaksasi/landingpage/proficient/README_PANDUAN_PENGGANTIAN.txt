PANDUAN PENGGANTIAN ISI — Atma Wellness
============================================================

Semua teks ada di index.html. Setiap elemen teks punya dua atribut:
  - isi elemen            = versi Bahasa Indonesia
  - atribut data-en="..." = versi Bahasa Inggris
Ganti keduanya agar tombol bahasa tetap bekerja. Untuk atribut lain:
  data-en-placeholder, data-en-alt, data-en-aria-label, data-en-title.

1. NAMA & LOGO
   - Nama tampil di header (.aw-brand__name / .rr-brand__name) dan footer.
   - Monogram di header berupa kotak dengan huruf/teks; ganti hurufnya atau
     ganti seluruh blok <span class="...__mark"> dengan <img src="assets/images/logo.svg">.
   - favicon.svg bisa diganti dengan file SVG lain bernama sama.

2. FOTO (maksimal 8 file)
   - Timpa file di assets/images/ dengan nama yang sama, atau ubah atribut src.
   - Simpan sebagai WebP (lebar maksimal 1200 px, kualitas 70-75) agar ringan.
   - Selalu isi alt dan data-en-alt dengan deskripsi foto.

3. NOMOR WHATSAPP
   - Format internasional tanpa tanda plus dan tanpa spasi: 6281234567890
   - Muncul di: tombol header, tombol hero, setiap tombol paket,
     tombol mengambang, bagian kontak, dan footer.
   - Cari "wa.me/6281234567890" di index.html lalu ganti semua.
   - Teks pesan otomatis ada setelah ?text= (dalam bentuk URL-encoded).

4. ALAMAT, EMAIL, JAM
   - Ada di bagian #kontak dan footer: Jl. Kemang Raya No. 24, Jakarta Selatan 12730
   - Email: halo@atmawellness.com

5. MEDIA SOSIAL
   - Tautan Instagram, Facebook, dan lainnya ada di bagian #kontak.
   - Ganti https://www.instagram.com/ dengan alamat akun sebenarnya.

6. HARGA, TESTIMONI, FAQ
   - Harga ada di #daftar-treatment, #paket-perawatan, #harga-add-on.
   - Testimoni ada di #testimoni; setiap slide satu <figure class="...-slide">.
   - FAQ ada di #faq; setiap item satu blok dengan tombol dan panel jawaban.
   - Hapus baris catatan "*contoh" setelah data asli dipasang.

7. WARNA & TIPOGRAFI
   - Semua warna ada di bagian :root pada assets/css/style.css:
     plum #5B2348, soft rose #F0C7C0, warm charcoal #1E191C, bone #F7F1EA
   - Font: Space Grotesk (judul) + Work Sans (teks), dimuat dari Google Fonts di index.html.

8. GOOGLE MAPS
   - Ganti alamat pada atribut src iframe di bagian #kontak dengan
     hasil "Share > Embed a map" dari Google Maps.

9. JUDUL & DESKRIPSI SEO
   - <title>, meta description, Open Graph, dan JSON-LD ada di <head>.
   - Ganti juga alamat domain pada canonical, og:url, sitemap.xml, robots.txt.
