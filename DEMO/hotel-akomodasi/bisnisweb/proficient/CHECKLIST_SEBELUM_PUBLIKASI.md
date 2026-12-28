# Checklist Sebelum Publikasi — Morae Residence

Gunakan daftar periksa ini sebelum website diserahkan kepada pelanggan atau dipublikasikan ke domain produksi.

## 1. Branding & Identitas
- [ ] Seluruh teks `Morae Residence` sudah diganti dengan nama brand resmi klien (bila bukan untuk portofolio). | Catatan:
- [ ] Monogram `M` pada header/footer dan `favicon.svg` sudah sesuai identitas klien. | Catatan:
- [ ] Warna brand (`--oat`, `--moss`, `--espresso`) di `assets/css/style.css` sudah disetujui klien. | Catatan:
- [ ] Tidak ada label `(data demo)` / `(contoh)` / `(ilustrasi)` yang tertinggal pada konten produksi. | Catatan:

## 2. Konten & Bilingual (ID / EN)
- [ ] Seluruh halaman sudah ditinjau dalam **Bahasa Indonesia (ID)** dan **Bahasa Inggris (EN)**. | Catatan:
- [ ] Tidak ada teks yang tertinggal dalam bahasa lain saat tombol `ID` / `EN` diklik. | Catatan:
- [ ] Preferensi bahasa tetap konsisten saat berpindah dari `index.html` ke semua file di `pages/`. | Catatan:
- [ ] Seluruh klaim fasilitas, tarif kamar, paket, syarat & ketentuan sudah diverifikasi pemilik hotel. | Catatan:
- [ ] Ulasan tamu asli telah memperoleh izin publikasi (bukan ulasan contoh). | Catatan:

## 3. Aset Foto (Batas 12 Foto)
- [ ] Jumlah total foto di `assets/images/` tepat **12 file** (tidak kurang dan tidak lebih). | Catatan:
- [ ] Seluruh 12 foto WebP sudah diganti dengan foto asli properti berlisensi sah. | Catatan:
- [ ] Tidak ada gambar pecah, terpotong tidak rapi, atau gagal dimuat di semua halaman. | Catatan:
- [ ] Seluruh gambar menampilkan alt text deskriptif dan caption Lightbox akurat di ID dan EN. | Catatan:

## 4. Kontak, WhatsApp & Peta
- [ ] Nomor `whatsappNumber` di `assets/js/translations.js` sudah diganti nomor resmi aktif. | Catatan:
- [ ] Semua tautan `wa.me` di header, hero, kartu paket, detail kamar, footer, dan tombol mengambang telah diuji. | Catatan:
- [ ] Alamat email (`mailto:`) dan media sosial (Instagram/Facebook) sudah benar dan aktif. | Catatan:
- [ ] Embed iframe Google Maps dan tautan `Buka di Google Maps` di `pages/pengalaman.html` menunjuk titik properti yang tepat. | Catatan:

## 5. Navigasi & Fungsi Interaktif
- [ ] Semua 8 menu navigasi mengarah ke file HTML yang tepat dan menandai halaman aktif (`aria-current="page"`). | Catatan:
- [ ] Menu mobile drawer membuka dan menutup rapi (termasuk tombol `Escape`). | Catatan:
- [ ] Filter kategori kamar di `pages/tipe-kamar.html` berfungsi (`Semua`, `Kamar`, `Suite`, `Keluarga`). | Catatan:
- [ ] Switcher 4 kamar & thumbnail foto di `pages/detail-kamar.html` berfungsi baik via klik tab maupun `?room=...`. | Catatan:
- [ ] Tab menu restoran di `pages/restoran.html` berfungsi (`Sarapan`, `Hidangan Utama`, `Kopi & Teh`). | Catatan:
- [ ] Galeri Lightbox di `index.html` dan `pages/fasilitas.html` bisa next, prev, tutup, dan navigasi keyboard. | Catatan:
- [ ] Accordion FAQ di `index.html` membuka dan menutup lancar. | Catatan:
- [ ] Formulir pertanyaan kamar & umum memvalidasi input kosong/nomor tidak valid dan menghasilkan tautan WhatsApp yang benar. | Catatan:
- [ ] Tombol Back to Top muncul saat halaman digulir dan kembali ke atas dengan halus. | Catatan:

## 6. SEO & Technical SEO
- [ ] Setiap halaman (8 halaman) memiliki `<title>` dan `<meta name="description">` unik. | Catatan:
- [ ] Kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` di `assets/js/translations.js` ikut diperbarui. | Catatan:
- [ ] Semua `https://GANTI-DOMAIN-FINAL.com` sudah diganti di 8 file HTML, `sitemap.xml`, dan `robots.txt`. | Catatan:
- [ ] Structured data `JSON-LD` di `index.html` sudah diisi data resmi dan lolos pengujian Rich Results. | Catatan:
- [ ] `og:image` dapat diakses langsung lewat HTTPS setelah deployment. | Catatan:
- [ ] Pemilik website telah memverifikasi domain di Google Search Console dan mengirim `sitemap.xml` (jika diinginkan). | Catatan:

## 7. Responsivitas, Performa & Keamanan
- [ ] Diuji di layar HP (~375px), tablet (~768px), laptop (~1280px), dan desktop (1440px) tanpa scroll horizontal. | Catatan:
- [ ] Tidak ada error JavaScript di Console browser. | Catatan:
- [ ] HTTPS/SSL aktif di hosting produksi. | Catatan:
- [ ] Tidak ada password, secret key, atau kredensial privat tersimpan di file frontend. | Catatan:
