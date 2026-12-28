-- ============================================================================
-- RENDRA AJI — Kebijakan Row-Level Security (RLS)
-- Jalankan SETELAH schema.sql. Satu akun admin; data brief masuk INSERT-ONLY.
-- ============================================================================

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE POLICY "Publik baca settings" ON public.site_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola settings" ON public.site_settings FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca proyek terbit" ON public.projects FOR SELECT USING (is_deleted = FALSE AND status = 'terbit');
CREATE POLICY "Admin kelola proyek" ON public.projects FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca skills" ON public.skills FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola skills" ON public.skills FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca experiences" ON public.experiences FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola experiences" ON public.experiences FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca testimonials" ON public.testimonials FOR SELECT USING (TRUE);
CREATE POLICY "Admin kelola testimonials" ON public.testimonials FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Publik baca articles" ON public.articles FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Admin kelola articles" ON public.articles FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Inquiries: Publik HANYA boleh INSERT brief baru
CREATE POLICY "Publik kirim brief" ON public.inquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admin baca brief" ON public.inquiries FOR SELECT USING (public.is_admin());
CREATE POLICY "Admin ubah brief" ON public.inquiries FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin hapus brief" ON public.inquiries FOR DELETE USING (public.is_admin());

CREATE POLICY "Admin profil sendiri" ON public.admin_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admin kelola logs" ON public.activity_logs FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
