# Checklist Sebelum Publikasi — Santiara Spa (D060)

Gunakan daftar periksa ini sebelum mengunggah website **`SANTIARA_SPA_WEBSITE/`** ke domain produksi.

---

## A. Identitas & Konten Demo
- [ ] Nama merek **Santiara Spa** sudah dikonfirmasi atau diganti dengan nama resmi di seluruh 8 HTML dan `assets/js/translations.js`.
- [ ] Nomor WhatsApp demo `6281277008890` / `+62 812-7700-8890` sudah diganti di `translations.js` dan semua file HTML (termasuk 3 tombol paket di `pages/paket.html`).
- [ ] Email demo `halo@santiaraspa-demo.id` sudah diganti email resmi.
- [ ] Alamat jalan & jam buka resmi sudah diperbarui di `translations.js`, JSON-LD `index.html`, footer semua halaman, dan tabel kontak `pages/pengalaman.html`.
- [ ] Tautan media sosial `santiaraspa.demo` (Instagram & Facebook) di footer 8 HTML sudah diganti akun resmi.
- [ ] Catatan teks demo (`footer.demoNote`, `common.demoNote`, label `(Contoh)`) sudah dihapus atau disesuaikan setelah seluruh data resmi aktif.
- [ ] Seluruh 6 treatment, durasi, area tubuh, tingkat tekanan, dan tarif di `SANTIARA_TREATMENTS` sudah diperiksa.
- [ ] Seluruh 3 paket perawatan (`Stillness Escape`, `Sanctuary for Two`, `Santiara Signature Reset`) dan ketentuan paket sudah diverifikasi.
- [ ] Profil 4 terapis (`pages/terapis.html` & `translations.js`) sudah diganti dengan tim asli beserta inisial monogramnya.
- [ ] Ulasan tamu (`rev1`–`rev3` di `index.html` & `translations.js`) sudah diganti testimoni asli.

## B. Peta, Gambar & Branding
- [ ] `<iframe>` Google Maps dan tombol *Buka Google Maps* di `pages/pengalaman.html#lokasi` mengarah tepat ke lokasi resmi.
- [ ] Jumlah file foto di `assets/images/` tepat **12 file WebP** dan semua tampil tajam tanpa gambar rusak.
- [ ] `favicon.svg` dan `assets/icons/santiara-mark.svg` sesuai identitas resmi bisnis.

## C. SEO & Domain Produksi
- [ ] Seluruh kemunculan `https://GANTI-DOMAIN-FINAL.com` sudah diganti domain HTTPS resmi di:
  - [ ] `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` & `image`)
  - [ ] 7 file HTML di `pages/`
  - [ ] `sitemap.xml` (8 URL)
  - [ ] `robots.txt` (`Sitemap:`)
- [ ] Seluruh `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `meta.*` di `translations.js` sudah disesuaikan dalam Bahasa Indonesia dan Inggris.
- [ ] Setiap halaman tetap memiliki tepat satu `<h1>`.
- [ ] Setelah live, uji URL di WhatsApp/Facebook Sharing Debugger dan kirim `sitemap.xml` ke Google Search Console.

## D. Uji Fungsional & Responsivitas
- [ ] Tampilan rapi tanpa horizontal scroll di desktop (≥1280px), tablet (768px), dan HP (360–390px).
- [ ] Navbar desktop tidak patah baris dan mobile drawer dapat dibuka/ditutup dengan tombol maupun `Escape`.
- [ ] Switcher **ID / EN** mengubah seluruh teks utama dan bertahan setelah refresh halaman.
- [ ] Filter kategori & tabel tarif di `pages/treatment.html` bekerja untuk semua kategori.
- [ ] Halaman `pages/detail-treatment.html?item=balinese|stone|scrub|facial|bath|scalp` memuat foto, spesifikasi, dan pesan WhatsApp yang tepat.
- [ ] Galeri Lightbox di `index.html` dan `pages/fasilitas.html` bisa dinavigasi dengan klik dan tombol panah keyboard.
- [ ] Accordion FAQ di `index.html#faq` membuka dan menutup jawaban dengan benar.
- [ ] Form permintaan jadwal (`pages/detail-treatment.html`) dan form pesan (`pages/pengalaman.html`) menampilkan pesan error bila kosong/tidak valid, lalu membuat tautan WhatsApp yang akurat bila valid.
- [ ] Tombol Back to Top muncul saat scroll dan tombol mengambang WhatsApp tidak menutupi konten penting di HP.
