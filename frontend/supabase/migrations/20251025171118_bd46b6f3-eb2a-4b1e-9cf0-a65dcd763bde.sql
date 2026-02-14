-- Drop old insecure storage policies that are still active
-- These policies allow unrestricted access and bypass the newer secure policies

-- Drop old insecure avatar policies
DROP POLICY IF EXISTS "Anyone can upload an avatar" ON storage.objects;
DROP POLICY IF EXISTS "Avatar images are publicly accessible" ON storage.objects;

-- Drop old insecure project-files policies
DROP POLICY IF EXISTS "Users can view project files" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload project files" ON storage.objects;

-- Drop old insecure attachments policies
DROP POLICY IF EXISTS "Users can view attachments" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload attachments" ON storage.objects;

-- The secure policies created in the previous migration will now be the only active policies:
-- - "Avatars are publicly readable" - Public read access (appropriate for avatars)
-- - "Users can upload own avatar" - Auth required with user-specific path
-- - "Team members can view project files" - Team-based access control
-- - "Team members can upload project files" - Team-based access control
-- - "Team members can view attachments" - Team-based access control
-- - "Team members can upload attachments" - Team-based access control