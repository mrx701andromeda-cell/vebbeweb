-- ============================================================================
-- TUMBUH ESTATE — Kebijakan Keamanan Row-Level Security (RLS)
-- Jalankan SETELAH schema.sql.
-- Prinsip: Data prospek (leads) bersifat INSERT-ONLY untuk publik,
--          dan hanya Admin terautentikasi yang dapat membaca/mengubah.
-- ============================================================================

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brochures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Fungsi bantu verifikasi admin terdaftar
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = auth.uid()
      AND role IN ('super_admin', 'admin', 'sales')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Publik boleh membaca katalog, proyek, brosur, artikel, FAQ, dan pengaturan situs
CREATE POLICY "Publik baca site_settings" ON public.site_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola site_settings" ON public.site_settings FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca properties aktif" ON public.properties FOR SELECT USING (is_deleted = FALSE);
CREATE POLICY "Admin kelola properties" ON public.properties FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca projects" ON public.projects FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola projects" ON public.projects FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca brochures" ON public.brochures FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola brochures" ON public.brochures FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca articles terbit" ON public.articles FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Admin kelola articles" ON public.articles FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca faqs" ON public.faqs FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola faqs" ON public.faqs FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Leads / Prospek: Pengunjung publik HANYA boleh INSERT (formulir survei/kontak)
CREATE POLICY "Publik kirim prospek baru" ON public.leads FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Hanya admin baca prospek" ON public.leads FOR SELECT USING (public.is_admin());
CREATE POLICY "Hanya admin ubah prospek" ON public.leads FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Hanya admin hapus prospek" ON public.leads FOR DELETE USING (public.is_admin());

-- Profil admin & Log aktivitas hanya untuk admin
CREATE POLICY "Admin baca profil sendiri" ON public.admin_profiles FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Admin kelola log aktivitas" ON public.activity_logs FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
