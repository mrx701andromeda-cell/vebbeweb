# Merekala — Website Katalog Produk (Demo)

Website statis **multi-page** untuk brand kriya rumah **Merekala** (kategori bisnis: Katalog Produk).
Dibangun murni dengan **HTML5, CSS3, dan JavaScript** tanpa framework, tanpa proses build, dan tanpa backend.

| Item | Nilai |
| --- | --- |
| Jenis website | Premium Multipage Website (Signature Proficient) |
| Jumlah halaman HTML | **10 halaman** (`index.html` + 9 file di `pages/`) |
| Jumlah menu utama | 9 menu di navigasi utama + halaman detail produk lewat kartu & footer |
| Jumlah foto | **14 foto** (tepat sesuai batas paket) |
| Bahasa | Indonesia (default) dan English, dapat dipilih di header setiap halaman |
| Desain | Oxblood, parchment, muted gold; serif editorial (Fraunces) + sans (Inter) + mono (JetBrains Mono) |

> Semua data bisnis pada demo ini (nama, alamat, nomor WhatsApp, harga, stok, testimoni) adalah **contoh**.
> Ganti dengan data asli sebelum dipublikasikan — panduan lengkap ada di `README_PANDUAN_PENGGANTIAN.md`.

---

## 1. Cara menjalankan

**Paling sederhana:** ekstrak folder `Merekala_WEBSITE`, lalu buka `index.html` dua kali klik di browser.
Seluruh tautan memakai path relatif, jadi website tetap berjalan dari folder mana pun.

**Disarankan (agar semua fitur dan font berjalan normal):**

```bash
cd Merekala_WEBSITE
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Alternatif lain: `npx serve .` atau ekstensi Live Server di VS Code.

Untuk publikasi cukup unggah **seluruh isi folder** ke hosting statis apa pun (Netlify, Vercel, Cloudflare Pages, cPanel `public_html`). Tidak ada proses build.

---

## 2. Daftar halaman dan pemetaan menu

| No | File | Judul halaman | Menu navigasi | Tujuan halaman |
| --- | --- | --- | --- | --- |
| 01 | `index.html` | Beranda | Beranda | Hero brand, kategori, produk unggulan, keunggulan, testimoni, promo, CTA |
| 02 | `pages/tentang.html` | Tentang | Tentang | Cerita brand, nilai, proses produksi, komitmen |
| 03 | `pages/kategori.html` | Kategori Produk | Kategori | Empat kategori bahan, spesifikasi, perbandingan |
| 04 | `pages/katalog.html` | Katalog Produk | Katalog | Grid 6 produk, filter kategori, galeri lightbox |
| 05 | `pages/detail-produk.html` | Detail Produk | — (dari kartu produk & footer) | Foto, harga, varian, tab spesifikasi/bahan/perawatan |
| 06 | `pages/koleksi.html` | Koleksi & Varian | Koleksi | Tiga koleksi dengan tab, pilihan warna/ukuran/paket |
| 07 | `pages/unggulan.html` | Produk Unggulan | Unggulan | Tiga produk prioritas, alasan pemilihan, rekomendasi |
| 08 | `pages/promo.html` | Promo & Penawaran | Promo | Tiga paket, kode promo, syarat, periode |
| 09 | `pages/panduan-pemesanan.html` | Panduan Pemesanan | Panduan | Alur pesan, formulir demo, FAQ akordeon, peta |
| 10 | `pages/pengiriman-retur.html` | Pengiriman & Retur | Pengiriman | Area kirim, estimasi, pengemasan, retur |

Jumlah file HTML = **10** (batas paket: maksimal 10). Semua menu utama mengarah ke halaman terpisah dengan URL sendiri.

---

## 3. Struktur folder

```text
Merekala_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── kategori.html
│   ├── katalog.html
│   ├── detail-produk.html
│   ├── koleksi.html
│   ├── unggulan.html
│   ├── promo.html
│   ├── panduan-pemesanan.html
│   └── pengiriman-retur.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── js/translations.js
│   └── images/            (14 foto, format PNG)
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

---

## 4. Daftar 14 foto

| No | File | Dipakai di | Fungsi |
| --- | --- | --- | --- |
| 1 | `hero-atelier.png` | Beranda | Visual hero + gambar Open Graph |
| 2 | `tentang-perajin.png` | Tentang | Foto cerita brand |
| 3 | `kategori-keramik.png` | Beranda, Kategori | Visual kategori keramik |
| 4 | `kategori-tenun.png` | Beranda, Kategori | Visual kategori tenun |
| 5 | `kategori-kayu.png` | Beranda, Kategori | Visual kategori kayu |
| 6 | `produk-mangkuk.png` | Beranda, Katalog, Koleksi, Detail | Foto produk Mangkuk Sagara |
| 7 | `produk-vas.png` | Beranda, Katalog, Detail, Unggulan | Foto produk Vas Lembah |
| 8 | `produk-selimut.png` | Beranda, Katalog, Koleksi, Detail, Unggulan | Foto produk Selimut Padang |
| 9 | `produk-nampan.png` | Katalog, Koleksi, Detail, Unggulan | Foto produk Nampan Ruas |
| 10 | `produk-teko.png` | Katalog, Koleksi, Detail | Foto produk Teko Pagi |
| 11 | `produk-tas.png` | Katalog, Koleksi, Kategori (anyaman) | Foto produk Tas Tebing |
| 12 | `proses-tangan.png` | Tentang, Panduan | Foto proses produksi |
| 13 | `interior-ruang.png` | Beranda, Promo, Pengiriman | Foto suasana ruang |
| 14 | `detail-glaze.png` | Detail Produk | Foto makro glasir |

Total aset foto = **14** (sesuai batas paket, tidak ada foto tambahan).

---

## 5. Fitur yang berfungsi

- **Navigasi multi-halaman** dengan penanda halaman aktif di desktop dan menu mobile.
- **Menu mobile** layar penuh (tombol hamburger, tutup dengan Esc atau setelah memilih menu).
- **Sticky navigation** yang berubah bayangan saat halaman digulir.
- **Bilingual ID/EN** untuk seluruh teks antarmuka dan konten, pilihan disimpan di `localStorage` dan terbawa antarhalaman.
- **Filter kategori katalog** (Semua, Keramik, Tenun, Kayu, Anyaman) + jumlah produk yang tampil + dukungan tautan `katalog.html?kategori=keramik`.
- **Galeri lightbox** pada foto produk di katalog (klik foto, navigasi panah, tombol Esc).
- **Tab interaktif**: koleksi di halaman Koleksi, spesifikasi/bahan/perawatan di halaman Detail Produk.
- **Slider testimoni** dengan tombol sebelumnya/berikutnya dan indikator titik.
- **Akordeon FAQ** memakai elemen `<details>` (bisa diakses keyboard).
- **Pemilih ukuran** produk (varian) yang memperbarui label ukuran terpilih.
- **Formulir demo** dengan validasi sisi klien dan ringkasan hasil di browser.
- **Tombol WhatsApp mengambang**, tombol kembali ke atas, dan animasi scroll reveal.
- **Peta Google Maps** (embed) pada halaman Panduan Pemesanan.
- **SEO**: title, meta description, canonical, Open Graph, Twitter Card, JSON-LD, sitemap, robots, alt text.
- **Responsif** untuk desktop, tablet, dan ponsel tanpa horizontal overflow.

---

## 6. Fitur yang memerlukan layanan tambahan

| Fitur | Status | Keterangan |
| --- | --- | --- |
| Formulir pertanyaan | **Frontend saja** | Hanya validasi + ringkasan di browser. Belum mengirim email atau menyimpan data. |
| Keranjang & pembayaran | **Tidak termasuk paket** | Pemesanan diarahkan ke WhatsApp. Payment gateway butuh pekerjaan tambahan. |
| Stok otomatis | **Tidak ada** | Stok dikonfirmasi manual lewat WhatsApp. |
| CMS / dashboard admin | **Tidak termasuk paket** | Konten diubah langsung di file HTML/JS. |
| Google Analytics / Pixel | **Belum dipasang** | Belum ada ID pengukuran. Lihat `KONFIGURASI_DAN_INTEGRASI.md`. |
| Google Maps API | **Tidak perlu** | Memakai embed publik `google.com/maps?...&output=embed`. |
| Font Google | **Eksternal** | Fraunces, Inter, JetBrains Mono dimuat dari Google Fonts (butuh internet). |

---

## 7. Catatan penting

- Nomor WhatsApp `+62 812-3456-7890`, email `halo@merekala.example`, dan alamat `Jl. Prawirotaman No. 24` adalah **data demo**.
- Testimoni pada halaman Beranda adalah **contoh**, bukan ulasan pelanggan sungguhan.
- Harga, stok, dan periode promo adalah **contoh**.
- Domain `https://merekala.example.com` pada canonical, Open Graph, sitemap, dan robots adalah **placeholder**.
- Semua instruksi penggantian ada di `README_PANDUAN_PENGGANTIAN.md`.
