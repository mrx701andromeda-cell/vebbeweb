============================================================
PANDUAN PENGGANTIAN KONTEN — ORIENTA WORKS
============================================================

1. MENGGANTI IDENTITAS BRAND, KONTAK & WHATSAPP
   - Buka assets/js/script.js dan cari objek `CONFIG` di bagian atas.
   - Ubah `whatsappNumber` ke nomor aktif format internasional tanpa tanda +
     (contoh: "6281234567890").
   - Ubah `whatsappDisplay`, `email`, `address`, `officeHours`, serta tautan
     media sosial pada `socials`.
   - Perbarui juga informasi yang tampil di index.html (footer, schema JSON-LD,
     dan meta tag di dalam <head>).

2. MENGGANTI TEKS INDONESIA & INGGRIS
   - Seluruh teks dwibahasa dikelola terpusat di objek `DATA` / atribut
     `data-id` dan `data-en` di assets/js/script.js & index.html.
   - Pastikan setiap kali mengubah teks bahasa Indonesia, padanan bahasa
     Inggris ikut diperbarui agar perpindahan bahasa tetap 100% konsisten.

3. MENGGANTI FOTO (MAKSIMAL 10 FOTO UNIK)
   Daftar alokasi 6 foto unik saat ini di folder assets/images/:
   - OW-01: ow-01-studio.webp       -> Hero, Galeri, Open Graph
   - OW-02: ow-02-team.webp         -> Profil & Sejarah, Galeri, Video 1
   - OW-03: ow-03-workspace.webp    -> Layanan, Solusi Perkantoran, Portofolio, Galeri
   - OW-04: ow-04-retail.webp       -> Layanan, Solusi Ritel & F&B, Portofolio, Galeri
   - OW-05: ow-05-residence.webp    -> Layanan, Solusi Hunian, Portofolio, Galeri
   - OW-06: ow-06-inspection.webp   -> Standar Mutu, Portofolio, Galeri, Video 2
   Disarankan memakai format WebP lebar 1200–1600px dengan kompresi wajar
   dan memperbarui atribut `alt` sesuai isi foto baru.

4. MENGGANTI PORTOFOLIO, TESTIMONI, FAQ & ARTIKEL
   - Perbarui array `PROJECTS`, `TESTIMONIALS`, `ARTICLES`, `FAQS`, `TEAM`,
     `TIERS`, dan `ROLES` di assets/js/script.js.
   - Hapus label "(Contoh)" / "(Sample)" setelah data resmi klien terpasang.

5. MENGGANTI LOGO & FAVICON
   - Logo monogram SVG berada di assets/icons/logo-ow.svg dan favicon.svg.
   - Anda dapat menggantinya dengan SVG atau PNG transparan milik klien.
