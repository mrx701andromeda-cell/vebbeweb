# Checklist Sebelum Publikasi — Jelajah Sora (D041)

Gunakan daftar periksa ini sebelum memublikasikan website Jelajah Sora ke domain resmi.

## 1. Konten & Identitas Bisnis
- [ ] Nama brand `Jelajah Sora` telah dikonfirmasi atau diganti sesuai nama resmi operator travel.
- [ ] Harga indikatif demo (`Rp6.800.000`, `Rp7.900.000`, `Rp4.950.000`) pada `index.html`, `pages/paket-perjalanan.html`, dan `translations.js` telah diganti dengan tarif resmi terbaru.
- [ ] Profil tim pendamping demo (`Sora Kinanti`, `Bayu Mahendra`, `Larasati Dewi`) pada `pages/tentang-operator.html` dan testimoni (`Raras & Bagus Pratama`) pada `index.html` telah diganti dengan data asli atau disetujui klien.
- [ ] Alamat studio (`Jl. Goutama Selatan No. 19, Ubud`), jam layanan, nomor telepon `(0361) 555-0141`, dan email (`sapa@jelajahsora-demo.id` / `hello@jelajahsora-demo.id`) sudah asli.
- [ ] Daftar fasilitas Termasuk / Belum Termasuk, syarat pemesanan, dan jadwal harian 4H3M telah diverifikasi tim operasional.
- [ ] Keterangan `(Demo)` / `(Contoh)` / `demoNotice` telah dihapus atau disesuaikan setelah seluruh data asli terpasang.

## 2. Visual & Batas Foto (8 Foto)
- [ ] Seluruh 8 foto di `assets/images/` telah diganti atau disetujui klien tanpa watermark.
- [ ] Rasio dimensi dan fokus wajah (terutama `photo-06-journey-host.jpg`) tampil rapi di bingkai *arch* dan kartu 4:3.
- [ ] Teks `alt` (Bahasa Indonesia di HTML & ID/EN di `translations.js`) sesuai isi foto terbaru.
- [ ] Total file di `assets/images/` tetap rapi dan terkompresi (ideal di bawah 400 KB per gambar).

## 3. Interaksi & Integrasi
- [ ] Nomor WhatsApp `6281300004100` telah diganti di seluruh 6 file HTML (`href`) dan kedua bahasa pada `assets/js/translations.js` (`common.waHref`).
- [ ] Embed Google Maps dan tombol `Buka di Google Maps` pada `index.html` dan `pages/detail-paket-itinerary.html` mengarah ke lokasi studio yang benar.
- [ ] Tautan Instagram, TikTok, dan YouTube di footer seluruh 6 halaman sudah aktif.
- [ ] Keputusan tentang formulir `#trip-form` sudah ditetapkan: disambungkan ke layanan form/backend, atau tetap diarahkan sebagai CTA WhatsApp.
- [ ] Filter kategori pada `pages/destinasi-wisata.html` dan accordion 4 hari pada `pages/detail-paket-itinerary.html` diuji bekerja mulus.

## 4. Bilingual (ID / EN)
- [ ] Pergantian ID ↔ EN diuji di seluruh 6 halaman dan tetap tersimpan saat berpindah halaman.
- [ ] Tidak ada teks campur bahasa yang tertinggal saat memilih EN maupun ID.

## 5. SEO, Domain & Indexing
- [ ] Seluruh kemunculan `https://jelajahsora-demo.id/` diganti dengan domain HTTPS resmi pada 6 file HTML, `sitemap.xml`, dan `robots.txt` (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] Tag `<title>`, `meta description`, `canonical`, `og:*`, `twitter:*`, dan JSON-LD `TravelAgency` pada `index.html` sudah sesuai.
- [ ] URL `og:image` dan `twitter:image` dapat diakses publik (HTTPS, status 200).
- [ ] `https://domain-resmi.id/sitemap.xml` dan `https://domain-resmi.id/robots.txt` dapat dibuka tanpa error setelah deploy.

## 6. Kualitas Teknis & Responsif
- [ ] Tampilan diuji di desktop (≥1280px), tablet (768px–1024px), dan ponsel (360px–430px) tanpa overflow horizontal.
- [ ] Semua tautan internal, tombol navigasi, menu seluler, tombol *kembali ke atas*, dan *skip-link* bekerja normal.
- [ ] Console browser bebas error JavaScript dan gambar/font memuat tanpa status 404.
