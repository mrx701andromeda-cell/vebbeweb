# Dokumentasi Teknis — Bening Laundry (D095)

## Tumpukan Teknologi
- **Markup:** HTML5 semantik (single `<h1>` per halaman, landmark `header`, `nav`, `main`, `footer`, breadcrumb, tabel semantik)
- **Styling:** CSS3 murni dengan CSS Custom Properties (`:root`), CSS Grid & Flexbox, tanpa framework eksternal
- **Tipografi:** Google Fonts `Cormorant Garamond` (400/500/600, italic) & `DM Sans` (400/500/600)
- **Interaktivitas:** Vanilla JavaScript (`assets/js/main.js` + `assets/js/translations.js`)

## Fitur Interaktif
1. **Pergantian Bahasa ID / EN:** Disimpan di `localStorage` dengan kunci `bening_laundry_lang`; memperbarui teks, placeholder, `alt`, `aria-label`, `<title>`, dan meta deskripsi/OG secara otomatis.
2. **Header Split Editorial & Dropdown:** Menu kiri/kanan dengan merek di tengah; berubah solid saat digulir (`is-scrolled`); dapat ditutup dengan klik luar atau tombol `Esc`.
3. **Drawer Seluler:** Navigasi penuh 10 halaman bernomor `01`–`10` pada layar `< 1080px`.
4. **Filter Kategori:** Pada `pages/layanan.html`, `pages/paket-langganan.html`, dan `pages/galeri-fasilitas.html`.
5. **Tabs Detail Perawatan:** 4 panel tab pada `pages/detail-perawatan.html`.
6. **FAQ Accordion:** Panel tanya jawab dengan tinggi animasi adaptif di `pages/alur-pemesanan.html`.
7. **Slider Testimoni:** Navigasi maju/mundur pada `index.html`.
8. **Lightbox Galeri:** Modal layar penuh untuk seluruh 14 foto lokal dengan tombol panah keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
9. **Simulasi Formulir Frontend:** Validasi input wajib & digit nomor telepon, output ringkasan aman memakai `textContent` (bebas XSS), dan pembentuk tautan WhatsApp prefilled otomatis.

## Catatan Kinerja & Aksesibilitas
- Gambar hero dimuat segera (`fetchpriority="high"`), gambar di bawah lipatan memakai `loading="lazy" decoding="async"`.
- Animasi scroll reveal hanya menggunakan properti compositor (`opacity` dan `transform`) serta menghormati `@media (prefers-reduced-motion: reduce)`.
- Mendukung navigasi keyboard dengan indikator `:focus-visible` dan tautan `Lewati ke konten utama`.
