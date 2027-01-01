PANDUAN PENGGANTIAN KONTEN — LUMA VILLA
=======================================

1. WHATSAPP, TELEPON, EMAIL, ALAMAT & SOSIAL MEDIA
   - Buka `assets/js/script.js` -> ubah objek `CONFIG` di bagian atas file:
     * whatsappNumber : kode negara tanpa + (contoh: 6281298765432)
     * displayPhone   : tampilan nomor ramah baca
     * email          : email resmi properti
     * address        : ubah versi `id` dan `en`
     * coords         : koordinat & elevasi properti Anda
   - Perbarui juga tautan media sosial dan iframe Google Maps pada `index.html`.

2. NAMA BRAND & LOGO
   - Ganti teks "Luma Villa" di `index.html` (<title>, meta, Open Graph, Schema,
     header, footer) dan `assets/js/script.js`.
   - Ganti `assets/icons/brand-mark.svg` dan `favicon.svg` bila memiliki logo sendiri.

3. PENGGANTIAN FOTO (6 FOTO UNIK, MAKS. 10)
   Daftar file di `assets/images/`:
     1) hero-villa-pool.webp         (Hero, Unit 3BR, Fasilitas Kolam, Galeri, Video 1, OG)
     2) unit-one-bedroom.webp        (Unit 1BR, Detail Unit, Galeri)
     3) unit-two-bedroom.webp        (Unit 2BR, Detail Unit, Galeri, Video 2)
     4) facility-bath-garden.webp    (Fasilitas Kamar Mandi Taman, Galeri)
     5) facility-dining-kitchen.webp (Fasilitas Dapur & Ruang Makan, Galeri)
     6) exp-terrace-dusk.webp        (Layanan Tambahan & Suasana Senja, Galeri)
   - Timpa file dengan nama yang sama dalam format WebP ringan (lebar maks.
     1280px untuk hero, 920px untuk kartu, kualitas 65–75) agar hosting cepat.

4. KONTEN DWIBAHASA (ID & EN)
   - Seluruh teks Indonesia (`id`) dan Inggris (`en`) berada di `assets/js/script.js`.
   - Setiap perubahan pada teks `id` sebaiknya diikuti pembaruan pada teks `en`.
   - Hapus label "(Contoh)" / "(Sample)" setelah mengganti data asli.

5. DOMAIN SEO
   - Ganti `https://CONTOH-DOMAIN-ANDA.com` pada `index.html`, `robots.txt`,
     dan `sitemap.xml` dengan domain HTTPS aktif Anda.
