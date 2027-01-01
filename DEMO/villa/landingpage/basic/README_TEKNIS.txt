DOKUMENTASI TEKNIS — TERAS SENJA
================================================================

1. SPESIFIKASI TEKNIS
   - Standar        : HTML5 semantik, CSS3 modern (Grid/Flexbox/Custom Properties), Vanilla JS (ES5+)
   - Tanpa Build    : Tidak memakai npm, React, Tailwind runtime, atau database
   - Responsivitas  : Optimal pada layar HP (360px+), tablet (768px+), dan desktop (1220px–1440px+)
   - Aksesibilitas  : Skip link, label formulir jelas, aria-expanded pada menu mobile, fokus keyboard terlihat,
                      dan dukungan prefers-reduced-motion.

2. ALOKASI & OPTIMASI 6 FOTO UNIK (assets/images/)
   Total ukuran awal sumber JPG: ~5,7 MB -> setelah kompresi WebP: ~560 KB (hemat ~90%).
   1) 01-teras-senja-eksterior.webp | 1100x821 | ~83 KB  | Hero (#beranda-villa), Unit Paviliun, Galeri 01
   2) 02-ruang-tamu-terbuka.webp    |  920x687 | ~101 KB | Tentang Villa (#tentang-villa), Unit Pelataran, Galeri 02
   3) 03-unit-kamar-utama.webp      |  960x717 | ~77 KB  | Tipe Unit (#tipe-villa-unit), Galeri 06
   4) 04-kamar-mandi-taman.webp     |  760x1018| ~89 KB  | Detail Unit (#detail-unit-villa), Galeri 03
   5) 05-kolam-taman-tropis.webp    |  960x717 | ~146 KB | Fasilitas (#fasilitas-villa), Galeri 05
   6) 06-momen-teh-senja.webp       |  760x1018| ~62 KB  | Pengalaman (#pengalaman-menginap), Galeri 04

   Catatan: Seluruh gambar di bawah lipatan layar memakai loading="lazy".

3. BINGKAI FOTO NON-PETAK & TIPOGRAFI
   - Bingkai foto dibuat murni dengan CSS (border-radius arsitektural & clip-path polygon)
     tanpa membebani file gambar tambahan: Pavilion Arch, Diagonal Leaf, Chamfered Ticket,
     Quarter Dome, Botanical Oval, Inverted Arch, dan Stepped Folio.
   - Tipografi memuat "Bricolage Grotesque" (judul & angka tabular) dan "DM Sans" (isi teks)
     melalui Google Fonts dengan fallback sistem agar tetap terbaca saat offline.

4. INTERAKSI JAVASCRIPT (assets/js/script.js)
   - Pengalih bahasa Indonesia / English (ID / EN) yang disimpan di localStorage,
     termasuk teks SVG denah, pesan error form, dan format pesan WhatsApp.
   - Toggle buka/tutup menu mobile (mendukung tombol Escape & klik di luar area menu).
   - Penanda aktif otomatis pada tautan navigasi desktop (IntersectionObserver).
   - Pengalih ringkasan 3 tipe unit villa tanpa menambah file foto baru.
   - Validasi formulir di sisi browser lalu merangkai tautan https://wa.me/... (tanpa server/database).
   - Tahun hak cipta footer diperbarui otomatis.

5. PENGUJIAN
   - Validasi markup & build preview dilakukan pada lingkungan kerja ini.
   - Pengujian lintas perangkat nyata (iOS Safari, Android Chrome, dan koneksi SSL hosting final)
     tetap disarankan sebelum publikasi ke pelanggan (lihat CHECKLIST_SEBELUM_PUBLIKASI.txt).
