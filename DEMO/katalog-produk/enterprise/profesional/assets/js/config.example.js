/* =====================================================================
 * KONFIGURASI LINGKUNGAN (CONTOH AMAN — TANPA KUNCI RAHASIA)
 * Salin file ini menjadi `config.js` saat menghubungkan ke Supabase asli.
 * Jangan pernah menaruh service_role key atau password di frontend!
 * ===================================================================== */
window.RUPA_PILIHAN_CONFIG = {
  MODE: 'DEMO', // 'DEMO' (localStorage) atau 'LIVE' (Supabase)
  SITE_URL: 'https://www.contoh-rupapilihan.id',
  SUPABASE_URL: '', // Contoh: 'https://xxxx.supabase.co'
  SUPABASE_ANON_KEY: '', // Public anon key (wajib disertai RLS di database/policies.sql)
  WHATSAPP_PRIMARY: '6281234567890',
  WHATSAPP_CORP: '6281234567891',
  MAX_PHOTOS: 30,
  MAX_VIDEOS: 3,
  GA4_MEASUREMENT_ID: '', // Contoh: 'G-XXXXXXXXXX'
  META_PIXEL_ID: '', // Contoh: '123456789012345'
  GSC_VERIFICATION: ''
};
