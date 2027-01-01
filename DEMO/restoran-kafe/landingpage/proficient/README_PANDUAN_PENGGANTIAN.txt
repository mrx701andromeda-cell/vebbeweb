================================================================
PANDUAN PENGGANTIAN KONTEN — DAPUR KALANDRA
================================================================

1. MENGGANTI NAMA BRAND & LOGO
   - Buka index.html lalu cari "Dapur Kalandra" dan ganti dengan
     nama restoran/kafe Anda (termasuk pada <title>, meta Open Graph,
     JSON-LD Schema, header, dan footer).
   - Ganti favicon.svg dan assets/icons/logo-mark.svg bila memiliki
     logo sendiri. Pastikan ukuran persegi dan kontras jelas.

2. MENGGANTI FOTO (MAKSIMAL 8 FILE DI assets/images/)
   Daftar alokasi foto saat ini (6 file unik, ±382 KB total):
   [1] hero-dapur-kalandra.webp   — Hero split-screen & galeri
   [2] dish-rendang-iga.webp      — Detail menu & galeri
   [3] dish-pasta-sambal.webp     — Menu utama & galeri
   [4] drink-kopi-tonik.webp      — Menu minuman, dessert & galeri
   [5] space-ruang-makan.webp     — Tentang, suasana & area, galeri
   [6] catering-meja-rasa.webp    — Catering, poster video, & galeri

   Tips menjaga website tetap ringan:
   - Gunakan format WebP dengan lebar 760–1100 px.
   - Simpan nama file yang sama agar tidak perlu mengubah HTML/JS.
   - Perbarui teks atribut alt="..." di index.html agar relevan.

3. MENGGANTI TEKS INDONESIA & INGGRIS
   - Sebagian besar teks utama memiliki atribut data-i18n di index.html
     dan nilai terjemahannya disimpan di objek I18N (id & en) dalam
     file assets/js/script.js.
   - Untuk daftar makanan, detail menu, daftar minuman, foto galeri,
     testimoni, dan FAQ, edit langsung array MENU_ITEMS, DRINKS,
     GALLERY, TESTIMONIALS, dan FAQS di dalam assets/js/script.js.
   - Pastikan kedua bahasa (idCopy/enCopy atau id/en) diperbarui.

4. MENGGANTI WARNA TEMA
   - Buka assets/css/style.css dan ubah variabel di blok :root:
     --dk-plum       : #4A1A34 (warna aksen utama)
     --dk-rose-wash  : #F3E6EA (latar lembut)
     --dk-charcoal   : #211D1F (teks judul & section gelap)
     --dk-paper      : #FAF7F8 (latar utama halaman)
