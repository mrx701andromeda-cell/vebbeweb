# Mori Table — Website Demo Statis (D074 · Signature Web Basic)

Website statis murni (**HTML5, CSS3, JavaScript**) multi-halaman untuk **Mori Table** (kategori Restoran & Kafe), dirancang dengan arahan visual **D074**: *soft contemporary wellness*, gradien lembut, sudut membulat, garis grid halus, tanda ukur teknis, serta palet **ink black**, **warm ivory**, dan **aged brass**.

## Daftar 8 Halaman HTML

| No | Halaman | File Aktual | Menu Navigasi |
|----|---------|-------------|---------------|
| 01 | Beranda Restoran | `index.html` | Beranda |
| 02 | Tentang Restoran | `pages/tentang.html` | Tentang |
| 03 | Menu Makanan | `pages/menu-makanan.html` | Menu → Menu Makanan |
| 04 | Detail Menu | `pages/detail-menu.html` | Menu → Detail Menu |
| 05 | Menu Minuman | `pages/menu-minuman.html` | Menu → Menu Minuman |
| 06 | Paket & Promo | `pages/paket-promo.html` | Paket |
| 07 | Suasana & Area | `pages/suasana-area.html` | Suasana |
| 08 | Fasilitas Restoran | `pages/fasilitas.html` | Fasilitas |

Navigasi utama pada header terdiri dari **6 menu** (`Beranda`, `Tentang`, `Menu`, `Paket`, `Suasana`, `Fasilitas`) dengan submenu dropdown pada `Menu` agar seluruh 8 halaman mudah dijangkau.

## Total Aset Foto (Tepat 10 Foto)

Seluruh foto tersimpan lokal di `assets/images/`:
1. `01-hero-mori-table.jpg` — Hero ruang makan utama
2. `02-signature-salmon-yuzu.jpg` — Seared Salmon & Kuah Yuzu
3. `03-signature-miso-rice-bowl.jpg` — Miso Eggplant & Silken Tofu Bowl
4. `04-menu-truffle-pasta.jpg` — Truffle Mushroom Tagliatelle
5. `05-menu-hojicha-dessert.jpg` — Hojicha Mille-Crepe & Sesame Gelato
6. `06-drink-matcha-ceremonial.jpg` — Ceremonial Uji Matcha Latte
7. `07-area-indoor-lounge.jpg` — Indoor Lounge & Alcove Tenang
8. `08-drink-yuzu-espresso-tonic.jpg` — Sparkling Yuzu Espresso Tonic
9. `09-area-outdoor-terrace.jpg` — Teras Taman Beratap Kaca
10. `10-area-private-dining.jpg` — Ruang Makan Privat Tirai Linen

Catatan: Aset ikon UI (`favicon.svg`, `assets/icons/whatsapp.svg`, `assets/icons/arrow-up.svg`, `assets/icons/monogram.svg`) adalah ikon vektor antarmuka, bukan foto.

## Fitur Frontend yang Berfungsi

- Responsif desktop, tablet, dan HP dengan navigasi sticky dan drawer menu mobile.
- Sistem dwibahasa (**ID** default / **EN**) yang disimpan di `localStorage` (`mori_lang`) dan terbawa ke seluruh 8 halaman.
- Filter kategori interaktif di **Menu Makanan** dan **Menu Minuman**.
- Toggle pilihan suhu **Panas / Dingin** yang menyesuaikan ukuran & estimasi harga di **Menu Minuman**.
- Pemilih hidangan unggulan dan kalkulator tambahan (add-on) di **Detail Menu** dengan tautan WhatsApp otomatis.
- Galeri interaktif dengan **Lightbox** layar penuh (dukungan keyboard `ESC`, panah kiri/kanan).
- Accordion syarat & ketentuan promo di **Paket & Promo**.
- Formulir permintaan reservasi **mode demo frontend** dengan validasi sisi klien, ringkasan pesan, dan tombol lanjut ke WhatsApp (tidak menyimpan ke database).
- Embed peta Google Maps (alamat contoh Kemang Selatan), tombol WhatsApp melayang, dan tombol kembali ke atas.

## Fitur yang Memerlukan Layanan / Backend Eksternal

- Penyimpanan dan konfirmasi reservasi otomatis (database / backend / email server).
- Payment gateway, e-commerce/keranjang belanja, login pengguna, CMS/blog dinamis, dan dashboard admin.
- Domain kustom `.com` dan layanan hosting produksi setelah masa demo/hosting gratis berakhir.

## Cara Menjalankan secara Lokal

1. Ekstrak folder `MORI_TABLE_WEBSITE`.
2. Klik dua kali `index.html` untuk membuka langsung di browser modern, **atau** gunakan Live Server / HTTP server lokal:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - VS Code: klik kanan `index.html` → **Open with Live Server**

## Dokumentasi Lengkap Lainnya

- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti data demo, foto, teks ID/EN, dan kode HTML SEO asli.
- `README_TEKNIS.md` — Penjelasan arsitektur folder, CSS, JS, dan batasan teknis.
- `KONFIGURASI_DAN_INTEGRASI.md` — Daftar integrasi eksternal dan status implementasi.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum publikasi.
