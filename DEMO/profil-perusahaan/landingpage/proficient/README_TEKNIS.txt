README TEKNIS — VANTARA CORP
==============================

ARSITEKTUR
- HTML5 semantik (single page, 1 file index.html)
- CSS3 modern dengan CSS Custom Properties (:root), CSS Grid, Flexbox, dan clamp()
- Vanilla JavaScript ES6+ tanpa dependensi framework eksternal
- 7 menu anchor navigasi utama + vertical storytelling rail desktop (>=1200px)

OPTIMASI PERFORMA & HOSTING
- Seluruh 6 foto unik dikompresi ke format WebP (libwebp):
  01-vantara-hq-architecture.webp     :  89 KB (1200px)
  02-vantara-leadership-briefing.webp :  51 KB (960px)
  03-vantara-industrial-survey.webp   :  62 KB (960px)
  04-vantara-operations-hub.webp      :  48 KB (960px)
  05-vantara-flagship-project.webp    :  59 KB (1024px)
  06-vantara-partner-pavilion.webp    :  92 KB (880px)
  Total aset gambar: ~400 KB (turun lebih dari 92% dari ukuran asli 5,4 MB).
- Lazy loading (`loading="lazy"`) aktif pada semua foto di bawah lipatan layar,
  sementara foto hero memakai `fetchpriority="high"`.
- Video embed menggunakan pola facade (klik untuk memuat iframe) sehingga tidak
  membebani kecepatan muat awal halaman.
- Animasi gulir menggunakan IntersectionObserver dan menghormati prefers-reduced-motion.

KOMPATIBILITAS
- Mendukung browser modern: Chrome, Edge, Firefox, Safari (desktop & mobile).
- Responsif di layar HP (360–600px), tablet (601–1120px), dan desktop (>=1121px).
- Tanpa scroll horizontal (overflow-x: clip).

CATATAN PENGUJIAN
- Kompresi gambar WebP, integritas struktur file, serta validitas arsip ZIP telah diperiksa.
- Pengujian visual manual pada perangkat fisik HP/tablet tetap disarankan setelah upload ke hosting.
