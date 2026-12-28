# Checklist Sebelum Publikasi — Savana Sembada (D054)

Gunakan daftar periksa ini sebelum meluncurkan website **Savana Sembada** ke domain produksi.

## 1. Branding & Konten Demo
- [ ] Nama properti, tagline, dan koordinat geografis telah sesuai data resmi pemilik.
- [ ] Nomor WhatsApp `6281390004455` dan tampilan `+62 813-9000-4455` telah diganti di `assets/js/translations.js` serta seluruh 8 file HTML (termasuk 3 tombol paket di `pages/paket.html`).
- [ ] Email `stay@savanasembada-demo.id` dan tautan Instagram/Facebook `savanasembada.demo` telah diganti.
- [ ] Tarif demo 4 unit villa (`lembah`, `savana`, `sembada`, `horizon`), 3 paket, dan 6 layanan tambahan sudah dikonfirmasi pemilik.
- [ ] Testimoni contoh pada Beranda sudah diganti ulasan asli atau dihapus bila belum tersedia.
- [ ] Label `(Contoh Demo)` / `(Ulasan contoh)` hanya dihapus setelah data diganti data asli.

## 2. Bilingual (ID / EN)
- [ ] Tombol pengalih bahasa **ID / EN** di header berfungsi di seluruh 8 halaman.
- [ ] Pilihan bahasa bertahan (`localStorage` key `savana_lang`) saat berpindah antar halaman dan saat browser di-refresh.
- [ ] Seluruh judul tab (`document.title`), caption Lightbox, kartu unit, tabel perbandingan, layanan, FAQ, dan pesan WhatsApp ikut berubah bahasa.

## 3. Aset Media (Kuota Tepat 12 Foto)
- [ ] Folder `assets/images/` berisi tepat **12 file `.webp`**.
- [ ] Semua gambar tampil tajam tanpa terdistorsi atau error `404` di DevTools Network.
- [ ] Atribut `alt` gambar (dan key `gal.01`–`gal.12` di `translations.js`) sudah deskriptif.

## 4. Fitur Interaktif & Tautan
- [ ] Navigasi desktop (8 menu) dan menu drawer mobile membuka halaman yang benar dengan `aria-current="page"` sesuai halaman aktif.
- [ ] Filter kategori di `pages/tipe-villa.html` (`Semua`, `Pasangan`, `Keluarga`, `Estate`) bekerja rapi.
- [ ] Switcher unit & parameter URL `?unit=lembah|savana|sembada|horizon` di `pages/detail-unit.html` menampilkan foto, thumbnail, spesifikasi, dan pesan WhatsApp yang sesuai.
- [ ] Filter kategori di `pages/layanan.html` (`Semua`, `Kuliner`, `Transportasi`, `Perawatan & Villa`) berfungsi.
- [ ] Galeri Lightbox di `index.html` dan `pages/fasilitas.html` bisa dibuka, digeser (`Sebelumnya`/`Berikutnya`/panah keyboard), dan ditutup (`Tutup`/`Esc`).
- [ ] Accordion FAQ di `index.html` membuka dan menutup dengan lancar.
- [ ] Form cek ketersediaan (`pages/detail-unit.html`) dan form pertanyaan (`pages/pengalaman.html`) menampilkan error saat field wajib kosong, serta menyiapkan tautan WhatsApp saat valid.
- [ ] Tombol **Back to Top** dan tombol mengambang **WhatsApp** tidak menutupi teks penting di mobile.

## 5. SEO & Teknis
- [ ] Seluruh kemunculan `https://GANTI-DOMAIN-FINAL.com` di 8 HTML, `sitemap.xml`, dan `robots.txt` sudah diganti domain produksi HTTPS.
- [ ] JSON-LD `LodgingBusiness` di `index.html` lolos validasi *Google Rich Results Test*.
- [ ] Peta Google Maps `iframe` di `pages/pengalaman.html` menunjuk koordinat lokasi yang benar.
- [ ] Tidak ada error pada tab **Console** di browser DevTools.
- [ ] Tampilan rapi dan bebas scroll horizontal pada viewport 360px (HP), 768px (tablet), dan 1440px (desktop).
- [ ] SSL / HTTPS aktif di domain produksi sebelum mendaftarkan `sitemap.xml` ke Google Search Console.
