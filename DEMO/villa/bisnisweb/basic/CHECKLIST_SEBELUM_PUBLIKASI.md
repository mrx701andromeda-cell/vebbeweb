# Checklist Sebelum Publikasi — Kalyana Retreat (D042)

Gunakan daftar periksa ini sebelum mengunggah website ke domain produksi klien.

## A. Konten & Identitas Bisnis
- [ ] Seluruh teks contoh `(Alamat contoh demo)`, `data contoh demo`, dan `Demo portofolio VEBBEWEB D042` sudah dihapus atau diganti dengan data resmi klien.
- [ ] Nama brand, cerita properti (`pages/tentang.html`), nama unit villa, luas bangunan, ukuran kolam, dan tarif sudah sesuai kondisi aktual.
- [ ] Fasilitas di `pages/fasilitas.html` hanya mencantumkan fasilitas yang benar-benar tersedia di lokasi.
- [ ] Kebijakan check-in, check-out, anak-anak, dan antar-jemput di `pages/pengalaman.html` sudah disetujui pengelola.

## B. Kontak & Tautan
- [ ] Nomor WhatsApp di `assets/js/translations.js` (`whatsappNumber`) serta seluruh teks telepon di `index.html` dan footer 6 halaman sudah diganti.
- [ ] Alamat surel `stay@kalyanaretreat.id` sudah diganti dengan surel resmi klien.
- [ ] Tautan Instagram dan Facebook (`@kalyanaretreat.demo`) sudah diganti dengan akun resmi atau dihapus bila tidak digunakan.
- [ ] Iframe peta dan tautan Google Maps pada `index.html` sudah mengarah ke koordinat asli properti.

## C. Foto & Batas Aset
- [ ] Seluruh 8 foto demo di `assets/images/` sudah diganti dengan foto asli properti (nama file dipertahankan sama, atau semua referensi di HTML & `translations.js` ikut diperbarui).
- [ ] Jumlah total foto tidak melebihi batas paket (**8 foto**).
- [ ] Rasio dan orientasi gambar rapi (tidak terpotong aneh di desktop maupun HP) serta teks `alt` mencerminkan isi foto baru.

## D. SEO & Domain
- [ ] Placeholder `https://GANTI_DENGAN_DOMAIN_FINAL.com` sudah diganti ke domain final HTTPS di **semua 6 file HTML**, **`sitemap.xml`**, dan **`robots.txt`**.
- [ ] `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image` sudah diperbarui sesuai panduan verbatim di `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Blok JSON-LD `LodgingBusiness` di `index.html` sudah menggunakan nama, alamat, telepon, URL, dan gambar resmi.
- [ ] Nilai `meta.home` sampai `meta.experience` di `assets/js/translations.js` (ID & EN) sudah diselaraskan agar tidak kembali ke teks demo saat pengunjung mengganti bahasa.

## E. Pengujian Fungsional & Responsif
- [ ] Semua link navigasi atas, drawer mobile, dan footer berfungsi tanpa halaman 404.
- [ ] Tombol bahasa **ID / EN** berpindah mulus, bertahan setelah *refresh*, dan ikut memperbarui judul tab browser.
- [ ] Filter kamar (`Semua`, `1 Kamar`, `2 Kamar`, `3 Kamar`) di `pages/tipe-villa.html` bekerja.
- [ ] Pemilih unit & tombol `− / +` kalkulator malam di `pages/detail-unit.html` bekerja dan tautan WhatsApp membawa estimasi yang benar.
- [ ] Akordeon FAQ di `pages/pengalaman.html` membuka dan menutup dengan lancar.
- [ ] Validasi formulir demo (modal & inline) menampilkan pesan galat saat kosong dan membentuk tautan WhatsApp saat terisi benar.
- [ ] Tampilan dicek pada lebar layar desktop (`≥1280px`), tablet (`~768px`), dan ponsel (`~390px`) tanpa *horizontal scroll*.

## F. Pasca-Unggah
- [ ] Aktifkan HTTPS/SSL pada domain produksi.
- [ ] Daftarkan domain dan kirim `sitemap.xml` di Google Search Console (belum dilakukan pada paket demo ini).
- [ ] Verifikasi tampilan *preview* tautan ketika dibagikan melalui WhatsApp/media sosial.
