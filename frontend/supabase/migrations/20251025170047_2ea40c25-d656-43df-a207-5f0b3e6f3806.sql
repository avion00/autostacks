-- Fix 1: Restrict team_members table to authenticated users only
DROP POLICY IF EXISTS "Team members are publicly viewable" ON public.team_members;

CREATE POLICY "Users can view their team memberships"
  ON public.team_members FOR SELECT
  USING (
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = team_members.project_id
      AND tm.user_id = auth.uid()
    )
  );

-- Fix 2: Create proper role management system with enum and separate function
CREATE TYPE public.app_role AS ENUM ('owner', 'admin', 'member', 'viewer');

-- Create security definer function for role checks (avoids RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role text)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.team_members
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Add check constraint to validate roles
ALTER TABLE public.team_members 
  ADD CONSTRAINT valid_role CHECK (role IN ('owner', 'admin', 'member', 'viewer'));

-- Fix 3: Secure storage buckets with proper RLS policies
-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Allow all operations for all users 16rdsxu_0" ON storage.objects;
DROP POLICY IF EXISTS "Allow all operations for all users 16rdsxu_1" ON storage.objects;
DROP POLICY IF EXISTS "Allow all operations for all users 16rdsxu_2" ON storage.objects;

-- Avatars bucket: Public read, authenticated upload to own folder
CREATE POLICY "Avatars are publicly readable"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'avatars' AND
    auth.uid() IS NOT NULL AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own avatar"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'avatars' AND
    auth.uid() IS NOT NULL AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own avatar"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'avatars' AND
    auth.uid() IS NOT NULL AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Project-files bucket: Team members only
CREATE POLICY "Team members can view project files"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'project-files' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1]::uuid = tm.project_id
    )
  );

CREATE POLICY "Team members can upload project files"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'project-files' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1]::uuid = tm.project_id
    )
  );

CREATE POLICY "Team members can update project files"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'project-files' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1]::uuid = tm.project_id
    )
  );

CREATE POLICY "Team members can delete project files"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'project-files' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1]::uuid = tm.project_id
    )
  );

-- Attachments bucket: Team members only
CREATE POLICY "Team members can view attachments"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'attachments' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      JOIN tasks t ON t.project_id = tm.project_id
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1] = t.id
    )
  );

CREATE POLICY "Team members can upload attachments"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'attachments' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      JOIN tasks t ON t.project_id = tm.project_id
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1] = t.id
    )
  );

CREATE POLICY "Team members can update attachments"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'attachments' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      JOIN tasks t ON t.project_id = tm.project_id
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1] = t.id
    )
  );

CREATE POLICY "Team members can delete attachments"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'attachments' AND
    auth.uid() IS NOT NULL AND
    EXISTS (
      SELECT 1 FROM team_members tm
      JOIN tasks t ON t.project_id = tm.project_id
      WHERE tm.user_id = auth.uid()
      AND (storage.foldername(name))[1] = t.id
    )
  );