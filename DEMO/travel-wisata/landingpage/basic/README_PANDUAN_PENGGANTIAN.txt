================================================================
PANDUAN PENGGANTIAN KONTEN & ASET — JELAJAH KALA
================================================================

1. MENGGANTI TEKS (INDONESIA & INGGRIS)
   Karena website mendukung dwibahasa (ID | EN), ubah teks di DUA tempat:
   a) Nilai default bahasa Indonesia pada index.html (untuk SEO awal).
   b) Kamus TRANSLATIONS.id dan TRANSLATIONS.en di assets/js/script.js.
   Pastikan nama kunci (data-i18n="...") selalu sama persis di kedua
   bahasa agar tidak ada teks yang tertinggal saat pengguna berganti bahasa.

2. MENGGANTI NOMOR WHATSAPP & ALAMAT
   a) Buka assets/js/script.js, ubah konstanta di bagian paling atas:
      - WHATSAPP_NUMBER = '6281234567890' (tanpa +, spasi, atau tanda -)
      - ADDRESS_TEXT    = 'Alamat resmi kantor Anda'
   b) Buka index.html, ganti seluruh tautan wa.me/6281234567890,
      teks nomor telepon, alamat kantor, email, dan tautan media sosial.

3. MENGGANTI HARGA & NAMA PAKET
   - Ubah harga statis pada index.html (area Hero dan 3 kartu .pkg-card).
   - Ubah atribut data-select-pkg="..." dan <option value="..."> agar
     pilihan paket pada formulir tetap terisi otomatis saat tombol diklik.
   - Sesuaikan teks paket & itinerary pada TRANSLATIONS.id dan .en.

4. MENGGANTI FOTO (PERTAHANKAN 6 FOTO RINGAN)
   - Ganti file di assets/images/ dengan nama file yang sama agar path
     tidak putus, atau perbarui src="..." dan width/height di index.html.
   - Disarankan format WebP kualitas 72–78%, lebar maks. 1280 px (hero)
     dan 960–1040 px (katalog/galeri) agar ukuran tetap ringan.
   - Perbarui teks alt dan kunci alt.* di script.js untuk aksesibilitas.

5. MENGGANTI PETA LOKASI
   - Peta default memakai OpenStreetMap (tanpa API key). Ubah parameter
     bbox=... dan marker=lat%2Clng pada iframe di bagian #kontak.
   - Ganti tautan https://maps.google.com/?q=... dengan koordinat resmi.

6. MENGGANTI DOMAIN SEO
   - Ganti https://contoh-domain-travel.com/ pada index.html (<link canonical>),
     robots.txt, dan sitemap.xml dengan domain resmi Anda.
