# Checklist Sebelum Publikasi — Sukha House (D084)

Centang setiap poin di bawah sebelum mengunggah situs ke hosting produksi:

- [ ] Ganti seluruh data demo (`+62 812-0000-0840`, `halo@sukhahouse.demo`, alamat Dharmawangsa demo) dengan data resmi bisnis.
- [ ] Perbarui tarif demo, durasi, serta deskripsi 6 treatment di `assets/js/data.js` agar sesuai daftar harga resmi.
- [ ] Ganti profil demo terapis (`Ayu Pratiwi`, `Ratna Dewi`, `Dina Kusuma`) di `assets/js/translations.js` dan `pages/terapis.html`.
- [ ] Ganti testimoni demo (`Nadia W.`, `Raka P.`, `Larasati D.`) dengan ulasan tamu asli atau hapus bagian tersebut jika belum tersedia.
- [ ] Sesuaikan atau hapus kode promo demo `SUKHA15`.
- [ ] Pastikan ke-10 foto di `assets/images/` telah diganti dengan dokumentasi asli spa (pertahankan nama file agar referensi tetap utuh).
- [ ] Perbarui tautan Google Maps embed di `pages/paket.html` ke lokasi asli.
- [ ] Ganti domain `https://sukhahouse.demo` di seluruh tag SEO (`canonical`, `og:url`, `og:image`, JSON-LD `DaySpa`), `sitemap.xml`, dan `robots.txt`.
- [ ] Uji pergantian bahasa **ID / EN** di seluruh 8 halaman, filter treatment, switcher `detail-treatment.html?item=...`, Lightbox 10 foto, FAQ accordion, dan formulir draf WhatsApp.
- [ ] Pastikan tampilan rapi di desktop (`1440px`), tablet (`768px`), dan ponsel (`390px`) tanpa teks terpotong atau scroll horizontal.
- [ ] Hapus label `(Demo)` / `(Data Demo)` setelah seluruh konten asli terpasang.
