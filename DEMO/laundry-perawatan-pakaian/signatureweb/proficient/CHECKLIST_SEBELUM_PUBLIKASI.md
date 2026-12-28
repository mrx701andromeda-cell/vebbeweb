# Checklist Sebelum Publikasi — Bening Laundry (D095)

## Identitas & Kontak
- [ ] Nama bisnis, tagline, dan logo/favicon sudah diganti dengan identitas resmi.
- [ ] Nomor WhatsApp (`whatsappNumber` & teks tampil) sudah diganti dan diuji klik.
- [ ] Email dan tautan media sosial aktif serta mengarah ke akun resmi.
- [ ] Alamat lengkap dan jam operasional sudah akurat di footer, JSON-LD, dan halaman Pickup & Delivery.

## Konten, Foto & Tarif
- [ ] Seluruh 14 foto demo di `assets/images/` telah diganti dengan dokumentasi asli usaha (bila diperlukan).
- [ ] Tarif kiloan, satuan, dry clean, sepatu, biaya antar-jemput, dan paket langganan telah diperbarui.
- [ ] Seluruh testimoni demo telah diganti dengan ulasan nyata pelanggan (atas izin) atau dihapus bila belum tersedia.
- [ ] Label `(Demo)` dan banner `Situs Demo` pada footer sudah dihapus setelah data asli terpasang.
- [ ] Perubahan teks pada HTML sudah disinkronkan di `assets/js/translations.js` (versi ID dan EN).

## SEO & Teknis
- [ ] `<title>`, `meta description`, `canonical`, Open Graph, dan Twitter Card di **10 file HTML** memakai domain resmi.
- [ ] JSON-LD `DryCleaningOrLaundry` pada `index.html` dan `pages/pickup-delivery.html` valid (tanpa error JSON).
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain resmi `https://`.
- [ ] Peta Google Maps pada `pages/pickup-delivery.html` mengarah ke titik lokasi sebenarnya.
- [ ] Uji tampilan dan menu di perangkat nyata (desktop, tablet, dan ponsel).
- [ ] Uji switch bahasa `ID | EN`, filter layanan/paket/galeri, tab perawatan, FAQ, Lightbox, serta validasi formulir.
