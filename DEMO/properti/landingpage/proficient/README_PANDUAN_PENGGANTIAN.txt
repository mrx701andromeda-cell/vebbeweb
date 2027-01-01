================================================================================
PANDUAN PENGGANTIAN KONTEN — NAVA HABITAT (PROPERTI)
================================================================================

1. ALOKASI FOTO (6 DARI MAKS. 8 FOTO UNIK — FORMAT WEBP RINGAN)
--------------------------------------------------------------------------------
No | Nama File                     | Digunakan Pada                      | Deskripsi
1  | hero-nava-hunian.webp         | Hero, Katalog (Arun), Galeri, OG    | Fasad hunian kontemporer sore hari
2  | unit-rumah-taman.webp         | Katalog (Sela Courtyard), Galeri    | Rumah taman kontemporer dua lantai
3  | unit-apartemen-loft.webp      | Katalog (Arka Loft), Galeri         | Interior apartemen loft plafon tinggi
4  | unit-komersial-arcade.webp    | Katalog (Arcade), Galeri            | Deretan ruko/arcade dua lantai
5  | kawasan-taman-nava.webp       | Proyek & Kawasan, Kavling, Video    | Koridor taman hijau & jalur pedestrian
6  | interior-kamar-utama.webp     | Profil Developer, Kala Suite, Galeri| Kamar tidur utama bernuansa hangat

Tips mengganti foto:
- Gunakan nama file yang sama persis agar tidak perlu mengubah HTML/JS.
- Kompres ke format WebP (lebar ideal 860–1080 px, kualitas 65–72%, target <100 KB)
  agar halaman cepat dibuka di jaringan seluler.
- Perbarui atribut alt di index.html dan objek PROPERTIES/GALLERY di script.js.

2. MENGGANTI TEKS INDONESIA & INGGRIS
--------------------------------------------------------------------------------
- Teks statis di halaman awal dapat diubah pada index.html (memiliki atribut
  data-i18n="...").
- Agar tombol alih bahasa ID/EN tetap sinkron, ubah juga nilai kunci yang sama
  di objek I18N (bagian `id` dan `en`) pada file assets/js/script.js.

3. MENGGANTI LISTING UNIT, HARGA, LEGALITAS & DENAH
--------------------------------------------------------------------------------
- Buka assets/js/script.js lalu ubah array PROPERTIES untuk mengganti nama unit,
  lokasi (`kemang`, `bintaro`, `bsd`), harga, luas tanah/bangunan, kamar, dan
  status legalitas.
- Jika mengganti kode lokasi, sesuaikan juga <option value="..."> pada elemen
  <select id="locationFilter"> di index.html.
- Perbandingan tabel & skema denah SVG sederhana berada di bagian #tipe-unit-denah
  pada index.html.

4. MENGGANTI TESTIMONI & FAQ
--------------------------------------------------------------------------------
- Testimoni slider berada pada array TESTIMONIALS di assets/js/script.js.
- Pertanyaan & jawaban FAQ accordion berada pada array FAQS di assets/js/script.js.
- Hapus label "(Contoh)" / "(Sample)" setelah diisi data pelanggan asli.

5. MENGGANTI IDENTITAS, ALAMAT, MEDIA SOSIAL & DOMAIN
--------------------------------------------------------------------------------
- Ganti nama "Nava Habitat", alamat kantor, email, dan tautan media sosial di
  bagian #kontak, footer, serta skrip JSON-LD pada <head> index.html.
- Ganti URL placeholder "https://domain-properti-anda.com/" pada:
  * <link rel="canonical"> dan meta Open Graph (index.html)
  * JSON-LD RealEstateAgent (index.html)
  * sitemap.xml
  * robots.txt
