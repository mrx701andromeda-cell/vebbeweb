========================================================================
PANDUAN PENGGANTIAN DATA & ASET — TIRTA SENJA (SPA & RELAKSASI)
========================================================================

Seluruh teks bilingual ID/EN, menu perawatan, paket, tambahan layanan,
profil terapis, promo/voucher, ulasan, FAQ, dan nomor WhatsApp berada
langsung di dalam `assets/js/script.js` dan `index.html`. Tidak perlu
build step atau install library — edit langsung dengan editor teks lalu
muat ulang browser.

1. MENGGANTI NAMA BRAND, ALAMAT, & NOMOR WHATSAPP
   File: `assets/js/script.js` dan `index.html`
   - Ubah `var WHATSAPP_NUMBER = "6281200000000";` di baris atas
     `assets/js/script.js` (format kode negara tanpa tanda +).
   - Ganti teks "Tirta Senja", alamat, email, Instagram, dan tautan WA
     pada objek `I18N` di `assets/js/script.js` serta fallback statis di
     `index.html`.
   - Hapus label "(Contoh)" / "(Sample)" setelah memakai data asli.

2. MENGGANTI MENU PERAWATAN, PAKET, ADD-ON, & TERAPIS
   File: `assets/js/script.js`
   - `TREATMENTS`: 6 menu perawatan (pijat, lulur, sauna, facial).
   - `PACKAGES`: 3 pilihan paket utama (individu, pasangan, lengkap).
   - `ADDONS`: daftar layanan tambahan & durasi ekstra.
   - `THERAPISTS`: nama, spesialisasi, & latar pelatihan terapis.
   - `PROMOS`: promo berkala & pilihan gift voucher.
   - `REVIEWS`, `POLICIES`, `FAQS`: testimoni, aturan, dan tanya jawab.

3. MENGGANTI FOTO SPA (AGAR TETAP RINGAN DI HOSTING)
   Folder: `assets/images/`
   Simpan pengganti dengan nama file yang sama:
   - hero-tirta-sanctuary.webp  (lanskap ~3:2, lebar ±1000 px)
   - tirta-massage-suite.webp   (lanskap ~4:3, lebar ±820 px)
   - tirta-hydro-sauna.webp     (lanskap ~4:3, lebar ±820 px)
   - tirta-body-scrub.webp      (lanskap ~4:3, lebar ±820 px)
   - tirta-facial-care.webp     (lanskap ~4:3, lebar ±820 px)
   - tirta-tea-lounge.webp      (lanskap ~4:3, lebar ±820 px)
   Gunakan format WebP (kualitas 68–75) agar halaman tetap ringan.

4. MENGGANTI VIDEO OPSIONAL (MAKS. 2 VIDEO)
   File: `assets/js/script.js` (variabel `VIDEOS`) & `index.html`
   - Saat ini berupa 2 slot video opsional tanpa link mati. Ganti dengan
     iframe YouTube/Vimeo resmi jika sudah tersedia.

5. MENGGANTI WARNA, FONT & IKON
   - Warna & tipografi: ubah variabel `:root` di `assets/css/style.css`.
   - Ikon SVG & logo teratai: berada di folder `assets/icons/`.

6. MENGGANTI DOMAIN & METADATA SEO
   File: `index.html`, `robots.txt`, `sitemap.xml`
   - Ganti `contoh-domain-spa.com` dengan domain aktif Anda.
   - Sesuaikan judul, deskripsi, OpenGraph, dan JSON-LD `DaySpa`.
