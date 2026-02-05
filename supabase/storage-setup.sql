-- Storage Bucket Setup for Supabase
-- Run this SQL in your Supabase SQL Editor to create the storage bucket

-- Create storage bucket for materials
INSERT INTO storage.buckets (id, name, public)
VALUES ('materials', 'materials', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for materials bucket
-- Anyone can read/download files (students don't need login)
CREATE POLICY IF NOT EXISTS "Anyone can read materials"
ON storage.objects FOR SELECT
USING (bucket_id = 'materials');

-- Only authenticated lecturers/admins can upload
CREATE POLICY IF NOT EXISTS "Lecturers can upload materials"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'materials'
  AND EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid()
    AND users.role IN ('lecturer', 'admin')
  )
);

-- Lecturers can update their own uploads
CREATE POLICY IF NOT EXISTS "Lecturers can update their own materials"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'materials'
  AND EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid()
    AND users.role IN ('lecturer', 'admin')
  )
);

-- Lecturers can delete their own uploads
CREATE POLICY IF NOT EXISTS "Lecturers can delete their own materials"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'materials'
  AND EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid()
    AND users.role IN ('lecturer', 'admin')
  )
);

-- Admins can delete any uploads
CREATE POLICY IF NOT EXISTS "Admins can delete any materials"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'materials'
  AND EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid()
    AND users.role = 'admin'
  )
);
