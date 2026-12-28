# Checklist Sebelum Publikasi — Bumi Jelajah (D065)

Gunakan daftar periksa ini sebelum meluncurkan website **Bumi Jelajah** ke domain resmi.

---

## A. Branding & Kontak Operator
- [ ] Nama brand `Bumi Jelajah` sudah diganti dengan nama travel resmi pada semua 10 HTML, logo SVG, favicon, dan `assets/js/translations.js`.
- [ ] Alamat kantor demo Prawirotaman sudah diganti alamat operasional asli (hapus label `(Demo)`).
- [ ] Nomor telepon & WhatsApp (`6281290406565` / `+62 812-9040-6565`) sudah diganti di `assets/js/utils.js`, JSON-LD, footer, tombol melayang, dan halaman privat.
- [ ] Email (`halo@bumijelajah.example`) dan akun media sosial sudah resmi.
- [ ] Jam operasional konsultasi sudah sesuai kenyataan.

## B. Data Travel & Wisata
- [ ] Daftar destinasi, musim terbaik, durasi ideal, dan catatan akses di `pages/destinasi.html` & `pages/detail-destinasi.html` sudah sesuai rute nyata.
- [ ] Harga indikatif paket (`Rp 6.850.000`, `Rp 3.450.000`, `Rp 4.200.000`) dan tabel termasuk/tidak termasuk di `pages/paket-perjalanan.html` sudah diperbarui.
- [ ] Rencana harian (`Hari 01–04`) serta persentase diskon grup (`8%` / `14%`) & add-on di `pages/detail-paket.html` dan `assets/js/utils.js` sudah valid.
- [ ] Daftar aktivitas, kelas transportasi/kapal phinisi, dan penginapan di `pages/aktivitas.html` & `pages/transportasi-akomodasi.html` sesuai mitra sebenarnya.
- [ ] Seluruh testimoni contoh di `index.html` sudah diganti ulasan asli atau diberi persetujuan klien.
- [ ] Daftar perlengkapan, etika, keselamatan, dan FAQ di `pages/panduan-perjalanan.html` sudah ditinjau pemandu lapangan.
- [ ] Iframe Google Maps di `pages/privat-grup.html` sudah menunjuk titik kantor asli.

## C. Foto, Logo & SEO
- [ ] 6 foto demo di `assets/images/` sudah diganti atau disetujui untuk dipakai (kompres `<= 400 KB` disarankan untuk kecepatan HP).
- [ ] Seluruh `<title>`, `<meta name="description">`, `canonical`, `og:*`, `twitter:*`, `sitemap.xml`, `robots.txt`, dan JSON-LD `TravelAgency` sudah memakai domain resmi (tidak ada `bumijelajah.example`).
- [ ] Validasi JSON-LD di *Google Rich Results Test* / *validator.schema.org*.
- [ ] Pasang `google-site-verification` dan `gtag.js` bila menggunakan Search Console / GA4.

## D. Uji Fungsional & Responsivitas
- [ ] Semua 10 halaman terbuka tanpa error `404` atau console error.
- [ ] Switch bahasa **ID ↔ EN** bekerja penuh dan tersimpan saat berpindah halaman.
- [ ] Rel cerita vertikal di sisi kiri desktop menyorot bab aktif saat di-scroll pada `index.html`.
- [ ] Filter kategori destinasi di `pages/destinasi.html` menyaring kartu dengan jumlah akurat.
- [ ] Tab destinasi di `pages/detail-destinasi.html` berpindah panel dengan rapi.
- [ ] Akordeon itinerary & kalkulator biaya di `pages/detail-paket.html` menghitung diskon dengan benar.
- [ ] Formulir di `pages/privat-grup.html` menampilkan error saat kosong dan membuat ringkasan + link WA valid saat terisi.
- [ ] Lightbox 6 frame di `pages/tentang.html` terbuka dan tertutup dengan tombol `×` maupun `Esc`.
- [ ] Tampilan rapi tanpa *horizontal overflow* di desktop (`1440px`), tablet (`768px`), dan ponsel (`390px`).
- [ ] SSL/HTTPS aktif dan tidak ada secret/API key di file frontend publik.
