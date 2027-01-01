================================================================
PANDUAN PENGGANTIAN KONTEN & ASET — BERSIHARA
================================================================

1. MENGGANTI TEKS (INDONESIA & INGGRIS)
   Karena website mendukung dwibahasa (ID | EN), ubah teks di DUA tempat:
   a) Nilai default bahasa Indonesia di index.html (bagus untuk SEO awal).
   b) Kamus TRANSLATIONS.id dan TRANSLATIONS.en di assets/js/script.js.
   Pastikan nama kunci data-i18n="..." sama persis di kedua bahasa agar
   seluruh elemen ikut berganti saat tombol ID | EN ditekan.

2. MENGGANTI NOMOR WHATSAPP & ALAMAT
   a) Buka assets/js/script.js, ubah konstanta di baris atas:
      - WHATSAPP_NUMBER = '6281234567890' (tanpa tanda +, spasi, atau -)
      - ADDRESS_TEXT    = 'Alamat resmi outlet Anda'
   b) Buka index.html, perbarui seluruh tautan wa.me/6281234567890,
      teks nomor telepon, alamat outlet, email, serta akun media sosial.

3. MENGGANTI HARGA, PROMO & NAMA LAYANAN
   - Perbarui angka harga pada ringkasan Hero dan 3 kartu .price-card.
   - Jika nama layanan diubah, sesuaikan juga atribut data-select-svc="..."
     dan nilai <option value="..."> di formulir agar pilihan terisi otomatis.
   - Perbarui teks deskripsi, estimasi, dan tabel kain di script.js.

4. MENGGANTI FOTO (MAKS. 6 FOTO UNIK)
   - Ganti file di assets/images/ dengan nama file yang sama atau sesuaikan
     path src="..." beserta width/height di index.html.
   - Pertahankan rasio potret 3:4 (sekitar 780x1040 px) agar pas sempurna
     di dalam bingkai lengkung arsitektural (.arch-frame).
   - Format WebP kualitas 72–76% menjaga foto tetap tajam & sangat ringan.
   - Perbarui alt text dan kunci alt.* di script.js.

5. MENGGANTI PETA LOKASI & DOMAIN SEO
   - Pada iframe OpenStreetMap di #kontak, ganti parameter bbox=... dan
     marker=lat%2Clng ke koordinat outlet Anda, serta tautan Google Maps.
   - Ganti https://contoh-domain-laundry.com/ di index.html (canonical),
     robots.txt, dan sitemap.xml dengan domain resmi.
