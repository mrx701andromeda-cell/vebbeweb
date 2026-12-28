# Checklist Sebelum Publikasi — Peta Rasa Travel (D077)

Gunakan daftar ini sebelum website diserahkan atau dipublikasikan ke domain final.

## 1. Branding & Konten Demo
- [ ] Ganti seluruh nama brand demo jika menggunakan brand pelanggan — Catatan: `__________`
- [ ] Perbarui logo stamp `PR` / `favicon.svg` sesuai identitas pelanggan — Catatan: `__________`
- [ ] Verifikasi & ganti alamat demo (`Jl. Prawirotaman No. 48, Yogyakarta 55153`) — Catatan: `__________`
- [ ] Ganti nomor telepon/WhatsApp demo (`+62 812-0000-0770` / `6281200000770`) di semua 8 file HTML & `translations.js` — Catatan: `__________`
- [ ] Ganti email demo (`halo@petarasatravel.example`) di semua 8 file HTML, JSON-LD, & `translations.js` — Catatan: `__________`
- [ ] Ganti nama & bio tim contoh (`Nadia Kusuma`, `Bima Prasetyo`, `Rani Wulandari`) dengan data asli — Catatan: `__________`
- [ ] Tinjau & setujui seluruh syarat pemesanan, harga indikatif, serta kebijakan termasuk/tidak termasuk — Catatan: `__________`

## 2. Aset Foto (Kuota: Tepat 10 Foto)
- [ ] Pastikan total file gambar di `assets/images/` tepat **10 file unik** — Catatan: `__________`
- [ ] Pastikan total tag `<img>` statis di seluruh 8 HTML tepat **10** (1:1 dengan file disk) — Catatan: `__________`
- [ ] Verifikasi lisensi komersial seluruh foto stok (`05`, `06`, `07`, `09`) sebelum rilis pelanggan — Catatan: `__________`
- [ ] Pastikan `alt` text setiap foto deskriptif dalam ID dan EN — Catatan: `__________`

## 3. Data Kategori Travel & Wisata
- [ ] Verifikasi daftar 6 destinasi (koordinat, wilayah, musim terbaik, durasi, akses, tips) — Catatan: `__________`
- [ ] Verifikasi 4 paket perjalanan & jadwal itinerary harian di `assets/js/translations.js` — Catatan: `__________`
- [ ] Verifikasi tabel aktivitas lapangan & kelas transportasi/akomodasi — Catatan: `__________`
- [ ] Pastikan label `(Contoh)` / `(indikatif demo)` dihapus hanya setelah angka resmi diverifikasi — Catatan: `__________`

## 4. Bilingual (ID / EN)
- [ ] Uji tombol `ID` / `EN` di semua 8 halaman — Catatan: `__________`
- [ ] Pastikan tidak ada teks ID yang tertinggal saat mode EN aktif (dan sebaliknya) — Catatan: `__________`
- [ ] Pastikan pilihan bahasa tersimpan saat berpindah halaman dan reload — Catatan: `__________`

## 5. Interaksi & Responsivitas
- [ ] Uji menu desktop & mobile drawer (buka, klik tautan, tutup dengan `Esc`) — Catatan: `__________`
- [ ] Uji strip kategori di Beranda & filter destinasi/paket — Catatan: `__________`
- [ ] Uji `detail-destinasi.html?slug=...` dan `detail-paket.html?id=...` — Catatan: `__________`
- [ ] Uji tab aktivitas, accordion itinerary & FAQ, Lightbox, dan tombol kembali ke atas — Catatan: `__________`
- [ ] Uji validasi formulir konsultasi demo (`#pr-inquiry-form`) dan tautan `wa.me` — Catatan: `__________`
- [ ] Uji tampilan desktop, tablet, dan HP (tanpa overflow horizontal atau teks terpotong) — Catatan: `__________`
- [ ] Periksa Console browser: tidak ada error JavaScript atau aset `404` — Catatan: `__________`

## 6. SEO, Domain, Hosting & Keamanan
- [ ] Ganti seluruh `https://petarasatravel.example` pada `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, `robots.txt`, dan `translations.js` — Catatan: `__________`
- [ ] Pastikan setiap halaman memiliki `<title>`, `<meta name="description">`, dan 1 `<h1>` unik — Catatan: `__________`
- [ ] Pastikan tidak ada `noindex` / `nofollow` yang tidak disengaja — Catatan: `__________`
- [ ] Validasi JSON-LD pada `index.html` menggunakan Rich Results Test setelah domain aktif — Catatan: `__________`
- [ ] Daftarkan domain ke Google Search Console & kirim `sitemap.xml` (opsional, dilakukan pemilik) — Catatan: `__________`
- [ ] Pastikan HTTPS/SSL aktif & tidak ada API key/secret key tersimpan di file frontend — Catatan: `__________`
- [ ] Periksa kebijakan privasi/ketentuan layanan jika form dihubungkan ke layanan eksternal — Catatan: `__________`
