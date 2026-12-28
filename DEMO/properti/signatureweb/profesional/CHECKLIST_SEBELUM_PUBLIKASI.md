# Checklist Sebelum Publikasi — Ruang Milik (D103)

Gunakan daftar periksa ini sebelum mengaktifkan website **Ruang Milik** di domain resmi agar tidak ada data demo, tautan rusak, atau informasi legal yang keliru.

---

## 1. Identitas Merek & Legalitas
- [ ] Ganti nama merek `Ruang Milik` jika menggunakan nama perusahaan/pengembang lain di seluruh 12 HTML dan `assets/js/translations.js`.
- [ ] Ganti logo `assets/icons/logo-mark.svg` dan `favicon.svg` dengan identitas resmi.
- [ ] Pastikan seluruh klaim legalitas sertifikat (contoh saat ini: `SHM (Contoh Data)`, `Strata Title / SHMSRS (Contoh)`, `SHGB / SHM (Contoh Data)`) diganti dengan status resmi yang sudah diverifikasi notaris/developer.
- [ ] Hapus label/catatan *(Data Demo)* atau *(Contoh)* setelah seluruh angka, jadwal serah terima, dan alamat terverifikasi.

## 2. Kontak, Alamat & Media Sosial
- [ ] Perbarui `whatsappNumber` di `assets/js/translations.js` (format internasional tanpa `+` atau spasi, contoh `62812...`).
- [ ] Perbarui `phoneDisplay`, `email`, `addressId`, `addressEn`, `hoursId`, `hoursEn`, dan `mapsLink` di `window.RM_CONFIG`.
- [ ] Perbarui URL `instagram`, `youtube`, dan `linkedin` pada `window.RM_CONFIG.socials`.
- [ ] Perbarui iframe Google Maps di `pages/lokasi-akses.html` ke titik koordinat lokasi pemasaran/proyek yang sebenarnya.
- [ ] Sinkronkan nomor telepon, email, dan alamat pada blok JSON-LD `RealEstateAgent` di `index.html`.

## 3. Data Listing Properti & Konten
- [ ] Verifikasi seluruh 8 listing di `window.RM_PROPERTIES` (harga, luas tanah, luas bangunan, jumlah kamar, carport, lantai, zona, status `tersedia`/`terbatas`, dan daftar fitur).
- [ ] Verifikasi angka jarak tempuh pada `pages/lokasi-akses.html` dan tahap pembangunan pada `pages/proyek-kawasan.html`.
- [ ] Ganti 4 testimoni contoh pada `window.RM_TESTIMONIALS` dengan ulasan asli yang sudah memperoleh izin tayang dari pembeli/penghuni.
- [ ] Perbarui suku bunga default dan catatan disclaimer simulasi KPR di `pages/skema-pembelian.html` agar sesuai kebijakan bank rekanan terkini.

## 4. Aset Visual (18 Foto)
- [ ] Pastikan **jumlah foto tetap sesuai kebutuhan**; jika mengganti foto di `assets/images/`, gunakan **nama file yang sama** atau perbarui referensi di HTML serta `assets/js/translations.js` (`RM_PROPERTIES` dan `RM_GALLERY`).
- [ ] Optimalkan ukuran foto (disarankan JPG/WebP terkompresi < 350 KB per foto) agar waktu muat halaman cepat di jaringan seluler.
- [ ] Pastikan seluruh foto memiliki hak pakai resmi dan menampilkan kondisi/visualisasi proyek yang akurat.
- [ ] Perbarui teks `alt` (ID dan EN) bila subjek foto diganti.

## 5. Bahasa Indonesia & Inggris (ID / EN)
- [ ] Uji tombol `ID | EN` di header pada seluruh 12 halaman.
- [ ] Pastikan seluruh teks penting, harga, fitur unit, tabel tipe unit, FAQ, dan formulir berubah konsisten antara Bahasa Indonesia dan Inggris.
- [ ] Periksa tidak ada terjemahan yang terpotong atau mencampur dua bahasa dalam satu kartu.

## 6. SEO, Domain & Pengindeksan
- [ ] Ikuti seluruh langkah penggantian di `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Pastikan **tidak ada lagi** teks `DOMAIN-DEMO-RUANGMILIK.example` di seluruh file HTML, JS, `sitemap.xml`, dan `robots.txt`.
- [ ] Daftarkan properti domain di **Google Search Console** dan kirimkan `https://domainresmianda.com/sitemap.xml`.
- [ ] Uji tampilan tautan saat dibagikan di WhatsApp/LinkedIn/X (judul, deskripsi, dan gambar `og:image`).

## 7. Uji Teknis Akhir (QA)
- [ ] Buka seluruh 12 halaman di browser desktop (`1440px`), tablet (`768px`), dan ponsel (`390px`).
- [ ] Uji filter kategori, filter zona, filter status, pengurutan harga, dan link `?unit=<id>` menuju halaman detail properti.
- [ ] Uji kalkulator KPR di `pages/skema-pembelian.html` dengan beberapa nilai harga, DP, bunga, dan tenor.
- [ ] Uji Lightbox 18 foto di `pages/galeri-visualisasi.html` (klik, panah kiri/kanan, dan tombol `Escape`).
- [ ] Uji validasi dan tombol kirim WhatsApp pada formulir `#form-survei` di `pages/panduan-pembeli.html`.
- [ ] Pastikan tidak ada error merah di Console DevTools dan tidak ada gambar gagal muat (HTTP 404).
