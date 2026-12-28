/* =====================================================================
   ORBIT MOBILITY — Contoh Konfigurasi Integrasi Produksi
   Salin file ini menjadi "config.js" dan isi dengan kredensial asli Anda.
   Jangan pernah menaruh SERVICE_ROLE_KEY / secret key di sisi browser!
   ===================================================================== */
window.ORBIT_CONFIG = {
  mode: 'demo', // Ubah ke 'production' saat sudah terhubung ke backend
  siteUrl: 'https://contoh-domain-anda.com',
  whatsappNumber: '6281234567890',
  supabase: {
    url: 'https://YOUR_PROJECT.supabase.co',
    anonKey: 'YOUR_PUBLIC_ANON_KEY',
  },
  analytics: {
    ga4Id: '',
    gtmId: '',
    metaPixelId: '',
  },
};
