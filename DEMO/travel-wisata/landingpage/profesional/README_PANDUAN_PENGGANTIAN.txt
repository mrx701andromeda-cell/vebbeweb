PANDUAN PENGGANTIAN KONTEN — CAKRAWALA TRIP
===========================================

Ikuti langkah berikut untuk mengganti identitas demo menjadi bisnis Anda sendiri:

1. NOMOR WHATSAPP, ALAMAT, EMAIL, & SOSIAL MEDIA
   - Buka file assets/js/script.js.
   - Cari bagian `CONFIG` di baris paling atas.
   - Ubah nilai:
     * whatsappNumber  : gunakan kode negara tanpa tanda + (contoh: 6281298765432)
     * displayPhone    : format tampilan ramah baca (contoh: +62 812-9876-5432)
     * email           : alamat email resmi bisnis Anda
     * address         : ubah versi `id` (Indonesia) dan `en` (Inggris)
     * instagram/youtube/tiktok : ganti tautan ke akun resmi Anda
   - Perbarui juga tautan WhatsApp statis di `index.html` bila diperlukan (JS
     otomatis menyinkronkan semua tombol ber-atribut `data-wa-link`).

2. NAMA BRAND & LOGO
   - Ganti teks "Cakrawala Trip" di `index.html` (tag <title>, meta description,
     Open Graph, Schema JSON-LD, header, footer) dan di `assets/js/script.js`.
   - Bila memiliki logo SVG sendiri, timpa `assets/icons/brand-mark.svg` dan
     `favicon.svg`.

3. PENGGANTIAN FOTO (MAKSIMAL 10 FOTO UNIK)
   Daftar 6 file foto unik yang saat ini digunakan di `assets/images/`:
     1) hero-komodo-voyage.webp    (Hero, Destinasi Komodo, Galeri, Video 1, OG)
     2) dest-raja-ampat.webp       (Destinasi Raja Ampat, Galeri, Video 2)
     3) dest-bromo-sunrise.webp    (Destinasi Bromo, Paket Bromo, Galeri)
     4) exp-snorkeling-reef.webp   (Aktivitas Snorkeling, Destinasi Karang, Galeri)
     5) stay-boutique-villa.webp   (Transportasi/Akomodasi, Retret Pesisir, Galeri)
     6) culture-ubud-terrace.webp  (Hero panel kecil, Tentang Operator, Ubud, Galeri)
   - Timpa file dengan nama yang sama agar tidak perlu mengubah jalur di kode.
   - Gunakan format WebP dengan lebar maks. 1440px (hero) atau 1000px (kartu) dan
     kompresi kualitas 75–80 agar tetap ringan untuk hosting.

4. TEKS, DESTINASI, PAKET, ITINERARY, TESTIMONI, & FAQ (2 BAHASA)
   - Seluruh data terstruktur dua bahasa (Indonesia `id` dan Inggris `en`) berada
     di `assets/js/script.js`.
   - Pastikan setiap kali mengubah teks Indonesia (`id`), Anda juga memperbarui
     padanan Bahasa Inggris (`en`) agar konsistensi dwibahasa tetap terjaga.
   - Hapus keterangan "(Contoh)" / "(Sample)" setelah mengganti data asli.

5. DOMAIN SEO (CANONICAL, SITEMAP, & ROBOTS)
   - Ganti seluruh teks `https://CONTOH-DOMAIN-ANDA.com` dengan domain aktif Anda
     pada file `index.html`, `robots.txt`, dan `sitemap.xml`.
