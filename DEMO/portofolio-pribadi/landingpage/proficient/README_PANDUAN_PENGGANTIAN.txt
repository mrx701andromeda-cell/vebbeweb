PANDUAN PENGGANTIAN KONTEN — DIMAS ARDHANA
==========================================

1. Mengganti Nomor WhatsApp & URL Video
---------------------------------------
Buka `assets/js/script.js` bagian atas (`SITE_CONFIG`):
- `whatsappNumber`: ganti "6281234567890" dengan nomor aktif (format internasional
  tanpa tanda + atau spasi).
- `brandName`: ganti "Dimas Ardhana" jika nama pemilik berbeda.
- `videoEmbedUrl`: ganti ID video YouTube di URL embed (`youtube-nocookie.com/embed/ID_VIDEO`).

Jangan lupa juga mengganti tautan `https://wa.me/6281234567890` di `index.html`
(bagian Kontak dan tombol WhatsApp melayang) serta `telephone` di JSON-LD.

2. Mengganti Teks Dwi Bahasa (ID & EN)
--------------------------------------
Hampir seluruh teks UI diperbarui dari objek `I18N.id` dan `I18N.en` di dalam
`assets/js/script.js`. Jika Anda mengganti teks di `index.html`, perbarui juga
key yang sama di kedua bahasa (`id` dan `en`) agar tombol ID | EN tetap sinkron.

3. Mengganti 6 Foto WebP
------------------------
Ganti file gambar di folder `assets/images/` menggunakan nama file yang sama
(atau perbarui atribut `src` & `data-src` di `index.html`):
- `01-portrait-dimas.webp`       -> Potret utama (rasio ideal 3:4, maks 900px)
- `02-project-ui.webp`           -> Proyek UI & studi kasus (rasio 16:9, maks 1280px)
- `03-project-packaging.webp`    -> Proyek identitas/kemasan (rasio 4:3, maks 1100px)
- `04-workspace-studio.webp`     -> Ruang kerja & poster video (rasio 16:9, maks 1280px)
- `05-workshop-kolaborasi.webp`  -> Sesi workshop/kolaborasi (rasio 4:3, maks 1100px)
- `06-detail-swatches.webp`      -> Detail material/palet (rasio 4:3, maks 1100px)

Tips performa: gunakan format WebP kualitas 55–70 agar ukuran file tetap kecil.

4. Mengganti Logo & Favicon
---------------------------
- Logo monogram header & footer: `assets/icons/da-mark.svg`
- Ikon tab browser: `favicon.svg`

5. Mengganti Warna Tema
-----------------------
Buka `assets/css/style.css` dan ubah variabel warna di blok `:root`:
- `--forest-900` / `--forest-800` (warna blok hijau hutan gelap)
- `--stone-100` / `--stone-50`    (warna latar batu kapur sejuk)
- `--copper-500` / `--copper-600` (warna aksen tembaga)

6. Mengganti Peta Google Maps
-----------------------------
Pada `index.html` bagian `#kontak`, ganti koordinat `-6.8796,107.6038` di atribut
`src` iframe peta dan tautan tombol Google Maps dengan koordinat lokasi Anda.
