-- Cosmetolog Sara — Supabase Schema & RLS Policies
-- Выполните этот SQL в Supabase Dashboard -> SQL Editor

-- 1. Таблица услуг
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('injection', 'threads', 'aesthetic', 'hardware')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  indications TEXT[] NOT NULL DEFAULT '{}',
  method TEXT DEFAULT '',
  duration TEXT DEFAULT '',
  course TEXT DEFAULT '',
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Таблица заявок на приём
CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  procedure_name TEXT NOT NULL,
  comment TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Новая' CHECK (status IN ('Новая', 'Подтверждена', 'Завершена')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Таблица статистики просмотров
CREATE TABLE IF NOT EXISTS public.site_metrics (
  key TEXT PRIMARY KEY,
  value BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.site_metrics (key, value)
VALUES ('page_views', 1)
ON CONFLICT (key) DO NOTHING;

-- 4. Включаем RLS для всех таблиц
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_metrics ENABLE ROW LEVEL SECURITY;

-- Права доступа для ролей Data API
GRANT SELECT ON public.services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.services TO authenticated;

GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.bookings TO authenticated;

GRANT SELECT, UPDATE ON public.site_metrics TO anon, authenticated;

-- Политики RLS для services
CREATE POLICY "Public can read services"
ON public.services FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated can insert services"
ON public.services FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated can update services"
ON public.services FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated can delete services"
ON public.services FOR DELETE
TO authenticated
USING (true);

-- Политики RLS для bookings
CREATE POLICY "Anyone can create booking"
ON public.bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated can view bookings"
ON public.bookings FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Authenticated can update bookings"
ON public.bookings FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated can delete bookings"
ON public.bookings FOR DELETE
TO authenticated
USING (true);

-- Политики RLS для site_metrics
CREATE POLICY "Anyone can read site_metrics"
ON public.site_metrics FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can update site_metrics"
ON public.site_metrics FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
