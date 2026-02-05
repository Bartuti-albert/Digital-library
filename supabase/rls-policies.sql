-- Row Level Security (RLS) Policies for Supabase
-- Run this SQL in your Supabase SQL Editor after creating the schema

-- Drop existing policies if they exist (for re-running)
DROP POLICY IF EXISTS "Anyone can read users" ON public.users;
DROP POLICY IF EXISTS "Users can read their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;

DROP POLICY IF EXISTS "Anyone can read courses" ON public.courses;
DROP POLICY IF EXISTS "Lecturers can create courses" ON public.courses;
DROP POLICY IF EXISTS "Lecturers and admins can update courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can delete courses" ON public.courses;

DROP POLICY IF EXISTS "Anyone can read materials" ON public.materials;
DROP POLICY IF EXISTS "Lecturers can create materials" ON public.materials;
DROP POLICY IF EXISTS "Lecturers can update their own materials" ON public.materials;
DROP POLICY IF EXISTS "Lecturers can delete their own materials" ON public.materials;
DROP POLICY IF EXISTS "Admins can delete any materials" ON public.materials;

-- Users policies
-- Anyone can read users (for displaying uploader info)
CREATE POLICY "Anyone can read users" ON public.users
  FOR SELECT USING (true);

-- Users can read their own profile
CREATE POLICY "Users can read their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Courses policies
-- Anyone can read courses (students don't need login)
CREATE POLICY "Anyone can read courses" ON public.courses
  FOR SELECT USING (true);

-- Only authenticated lecturers/admins can create courses
CREATE POLICY "Lecturers can create courses" ON public.courses
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role IN ('lecturer', 'admin')
    )
  );

-- Lecturers and admins can update courses
CREATE POLICY "Lecturers and admins can update courses" ON public.courses
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role IN ('lecturer', 'admin')
    )
  );

-- Only admins can delete courses
CREATE POLICY "Admins can delete courses" ON public.courses
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

-- Materials policies
-- Anyone can read materials (students don't need login)
CREATE POLICY "Anyone can read materials" ON public.materials
  FOR SELECT USING (true);

-- Only authenticated lecturers/admins can create materials
CREATE POLICY "Lecturers can create materials" ON public.materials
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role IN ('lecturer', 'admin')
    )
    AND uploaded_by = auth.uid()
  );

-- Lecturers can update their own materials
CREATE POLICY "Lecturers can update their own materials" ON public.materials
  FOR UPDATE USING (
    uploaded_by = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role IN ('lecturer', 'admin')
    )
  );

-- Lecturers can delete their own materials
CREATE POLICY "Lecturers can delete their own materials" ON public.materials
  FOR DELETE USING (
    uploaded_by = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role IN ('lecturer', 'admin')
    )
  );

-- Admins can delete any materials
CREATE POLICY "Admins can delete any materials" ON public.materials
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name, role)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'name', 'lecturer');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile when auth user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
