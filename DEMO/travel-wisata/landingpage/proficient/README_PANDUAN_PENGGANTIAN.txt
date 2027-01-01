================================================================
PANDUAN PENGGANTIAN KONTEN
Rantau Raya — Travel & Wisata · Landing Page Proficient
================================================================
Semua pengeditan cukup dilakukan dengan text editor sederhana
(Notepad, VS Code, dsb.). Simpan file dengan format UTF-8.

1. GANTI NAMA BISNIS
--------------------
Buka index.html, cari (Ctrl+F) kata "Rantau Raya" dan
"rantauraya", ganti dengan nama bisnis Anda, termasuk:
- Judul tab & meta (bagian <head>)
- Logo teks di header dan footer
- Nama email contoh halo@rantauraya.example.com
- Domain contoh www.rantauraya.example.com di canonical,
  Open Graph, schema, robots.txt, dan sitemap.xml

2. GANTI TEKS INDONESIA
-----------------------
Semua teks Indonesia langsung di dalam index.html.
Cukup edit paragraf/judulnya; jangan menghapus atribut
data-i18n="..." karena dipakai sistem dua bahasa.

3. GANTI TEKS INGGRIS
---------------------
Buka assets/js/script.js, cari bagian "var I18N = {"
lalu bagian "en: {". Di sana ada terjemahan berpasangan
dengan teks Indonesia. Edit nilai di sebelah kanan ":".
Contoh: navHome: "Home" -> ganti "Home" sesuai kebutuhan.

4. GANTI NOMOR WHATSAPP
-----------------------
Buka assets/js/script.js, baris paling atas bagian
KONFIGURASI:
  var WA_NUMBER = "6281234567890";
Ganti dengan nomor Anda, format: 62 + nomor tanpa 0 di depan
dan tanpa spasi/tanda hubung.
Sekali ganti, semua tombol WhatsApp (floating, header, paket,
formulir) otomatis mengikuti.

5. GANTI PESAN PEMBUKA WHATSAPP
-------------------------------
Masih di bagian KONFIGURASI pada script.js:
  var WA_GREETING = { id: "...", en: "..." };

6. GANTI FOTO (MAKSIMAL 8)
--------------------------
- Semua foto ada di assets/images/ (8 file WebP).
- Ganti file dengan nama yang sama, maka tidak perlu ubah kode.
- Foto baru sebaiknya format WebP, lebar maksimal 1400 px
  (hero) dan 1100 px (lainnya), ukuran file di bawah 300 KB.
- Update juga teks alt (deskripsi foto) di index.html — atribut
  alt — agar SEO tetap baik. Versi Inggrisnya ada di I18N
  dengan kunci alt*.

Alokasi foto saat ini:
1. hero-pad.webp          -> Hero + galeri 1 (Pulau Padar)
2. about-operator.webp    -> Tentang Operator
3. dest-nusa.webp         -> Destinasi Nusa Penida + galeri 3
4. dest-borobudur.webp    -> Destinasi Borobudur + aktivitas + galeri 5
5. dest-lombok.webp       -> Destinasi Lombok
6. act-snorkel.webp       -> Aktivitas snorkeling + galeri 2
7. act-kuliner.webp       -> Aktivitas kuliner + galeri 4
8. akomodasi-resort.webp  -> Transportasi & akomodasi + galeri 6

7. GANTI VIDEO
--------------
Cari di index.html baris berisi youtube-nocookie.com/embed,
ganti kode setelah /embed/ dengan ID video YouTube Anda
(bagian setelah "watch?v=" pada link video Anda).

8. GANTI ALAMAT & GOOGLE MAPS
-----------------------------
- Teks alamat ada di section Kontak index.html (versi Inggris
  di kunci kcAddrValue).
- Peta: cari "maps?q=" di index.html, ganti nilai q dengan
  nama/alamat bisnis Anda, atau ikuti
  KONFIGURASI_DAN_INTEGRASI.txt untuk pin presisi.

9. GANTI SOSIAL MEDIA
---------------------
Di section Kontak dan footer, cari instagram.com dan
facebook.com, ganti dengan akun Anda.

10. GANTI HARGA & PAKET
-----------------------
Harga paket ada di section Paket Perjalanan (index.html) dan
versi Inggrisnya tidak perlu diubah ulang karena angka tidak
diterjemahkan. Angka sekarang adalah CONTOH.

VEBBEWEB — Landing Page Proficient
