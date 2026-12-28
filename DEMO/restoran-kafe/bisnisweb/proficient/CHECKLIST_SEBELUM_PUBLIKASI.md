# Checklist Sebelum Publikasi — Racik Pagi (D050)

Gunakan daftar periksa ini sebelum website dipublikasikan ke domain resmi dan diserahkan kepada pelanggan.

## 1. Identitas & Branding
- [ ] Nama brand demo **"Racik Pagi"** sudah diganti (jika dipakai untuk klien berbeda) di header, footer, konten, `<title>`, metadata, alt text, dan JSON-LD.
- [ ] Logo monogram `RP` (`favicon.svg` dan SVG inline di header/footer 8 halaman) sesuai identitas brand final.
- [ ] Stempel D050 pada hero `index.html` dan `pages/tentang.html` sudah disesuaikan teksnya.
- [ ] Palet warna (`assets/css/style.css`) sudah disetujui pemilik bisnis.
- **Catatan:** ___________________________

## 2. Konten & Data Bisnis
- [ ] Tidak ada kalimat demo atau label `(Demo)` / `(Contoh)` yang tersisa pada website produksi.
- [ ] Seluruh cerita brand, visi, misi, dan lini masa di `pages/tentang.html` sudah diverifikasi.
- [ ] Seluruh **3 testimoni** di `index.html` sudah diganti dengan ulasan pelanggan asli yang terverifikasi (atau disembunyikan bila belum tersedia).
- [ ] Seluruh jam operasional, hari libur, dan waktu last order sudah benar.
- **Catatan:** ___________________________

## 3. Data Khusus Restoran & Kafe
- [ ] Seluruh nama menu, kategori, deskripsi, porsi, komposisi, dan harga di `SITE_DATA.dishes` akurat.
- [ ] Catatan **alergen** (telur, kacang, udang/terasi, gluten, susu, kedelai) sudah diverifikasi oleh dapur.
- [ ] Tingkat kepedasan dan daftar pilihan tambahan (add-ons) sesuai harga terbaru.
- [ ] Menu minuman, ukuran gelas, catatan rasa, dan selisih harga Panas/Dingin di `SITE_DATA.drinks` sudah akurat.
- [ ] Paket promo, periode berlaku, dan syarat ketentuan di `pages/paket-promo.html` telah disetujui pemilik.
- [ ] Kapasitas 3 area (indoor, outdoor, semi-privat) di `pages/suasana-area.html` sudah sesuai lokasi nyata.
- [ ] Daftar fasilitas (Wi-Fi, parkir, high chair, aksesibilitas, pembayaran QRIS/kartu, mushola) sesuai kondisi asli.
- **Catatan:** ___________________________

## 4. Aset Foto (Tepat 12 Foto WebP)
- [ ] Seluruh 12 file di `assets/images/` sudah diganti dengan foto asli milik bisnis atau stok berlisensi sah untuk penggunaan komersial.
- [ ] Tidak ada gambar pecah, terpotong tidak rapi, atau melebihi batas kuota 12 foto paket.
- [ ] Seluruh gambar memiliki `alt` yang akurat dan ukuran file terkompresi dengan baik (`.webp`).
- **Catatan:** ___________________________

## 5. Kontak, Peta & Media Sosial
- [ ] Nomor WhatsApp `6281200000500` diganti nomor asli di `assets/js/translations.js` dan semua tag `<a href="https://wa.me/...">`.
- [ ] Nomor telepon tampil dan alamat email `halo@racikpagi.example` sudah diganti alamat resmi.
- [ ] Alamat lengkap, link Google Maps, dan iframe peta menunjuk tepat ke lokasi restoran.
- [ ] Tautan Instagram, Facebook, dan TikTok valid serta mengarah ke akun aktif.
- **Catatan:** ___________________________

## 6. Bahasa Indonesia & Inggris
- [ ] Seluruh teks di `I18N.id` dan `I18N.en` sudah diperbarui selaras.
- [ ] Sudah diuji tombol `ID` dan `EN` di seluruh 8 halaman; tidak ada teks tertinggal dalam bahasa yang salah.
- [ ] Pilihan bahasa tersimpan saat berpindah antarhalaman dan saat browser dimuat ulang.
- **Catatan:** ___________________________

## 7. Fitur & Interaktivitas
- [ ] Navigasi desktop & drawer mobile berfungsi di 8 halaman; status menu aktif akurat.
- [ ] Filter kategori Menu Makanan, Menu Minuman, dan Galeri bekerja baik.
- [ ] Pengalih suhu Panas/Dingin mengubah harga minuman dengan tepat.
- [ ] Pemilih hidangan dan checkbox tambahan di `pages/detail-menu.html` menghitung subtotal akurat.
- [ ] Galeri Lightbox terbuka saat foto diklik, mendukung tombol Sebelumnya/Berikutnya/Tutup serta panah keyboard & `Escape`.
- [ ] Accordion syarat promo dan FAQ membuka/menutup dengan lancar.
- [ ] Formulir reservasi menampilkan pesan error bila kosong/tidak valid, dan menampilkan ringkasan yang benar bila valid.
- [ ] Keputusan layanan pengiriman formulir (tetap lewat WhatsApp atau hubungkan backend form) sudah diterapkan dan dijelaskan jujur di antarmuka.
- [ ] Tombol Kembali ke Atas muncul saat halaman digulir dan berfungsi halus.
- **Catatan:** ___________________________

## 8. SEO On-Page & Technical SEO
- [ ] `<title>` unik dan deskriptif pada seluruh 8 file HTML.
- [ ] `<meta name="description">` unik (120–160 karakter ideal) pada seluruh 8 file HTML.
- [ ] Domain demo `https://racikpagi.example/` diganti domain final di seluruh tag `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, dan `robots.txt`.
- [ ] `<meta name="robots">` bernilai `index, follow` (tidak ada `noindex` tidak sengaja).
- [ ] Hanya ada 1 `<h1>` utama pada setiap halaman dengan hierarki `<h2>`/`<h3>` yang logis.
- [ ] Structured data JSON-LD (`Restaurant` di `index.html` & `FAQPage` di `pages/fasilitas.html`) lolos validasi tanpa error.
- [ ] Preview tautan saat dibagikan ke WhatsApp/Media Sosial (Open Graph) menampilkan judul, deskripsi, dan gambar yang tepat.
- **Catatan:** ___________________________

## 9. Keamanan, Privasi, Performa & Responsivitas
- [ ] HTTPS/SSL aktif di hosting produksi dan HTTP dialihkan ke HTTPS.
- [ ] Tidak ada secret key, password, atau kredensial privat di file HTML/CSS/JS.
- [ ] Tidak ada error JavaScript di Console browser dan tidak ada aset 404 di tab Network.
- [ ] Diuji pada desktop (1440px), tablet (~768px), dan HP (~390px) tanpa overflow horizontal atau teks bertumpuk.
- [ ] Search Console & (opsional) Analytics dikonfigurasi oleh pemilik setelah domain final aktif.
- **Catatan:** ___________________________
