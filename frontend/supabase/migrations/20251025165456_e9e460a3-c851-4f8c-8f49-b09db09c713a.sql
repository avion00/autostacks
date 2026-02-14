-- Fix RLS policies to require authentication and proper access control

-- 1. Fix projects table RLS - restrict to team members only
DROP POLICY IF EXISTS "Allow all operations on projects" ON public.projects;

CREATE POLICY "Team members can view their projects"
  ON public.projects FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = projects.id 
      AND tm.user_id = auth.uid()
    )
  );

CREATE POLICY "Team owners can create projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Team admins can update projects"
  ON public.projects FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = projects.id 
      AND tm.user_id = auth.uid()
      AND tm.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Team owners can delete projects"
  ON public.projects FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = projects.id 
      AND tm.user_id = auth.uid()
      AND tm.role = 'owner'
    )
  );

-- 2. Fix tasks table RLS - restrict to project team members
DROP POLICY IF EXISTS "Allow all operations on tasks" ON public.tasks;

CREATE POLICY "Team members can view project tasks"
  ON public.tasks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = tasks.project_id 
      AND tm.user_id = auth.uid()
    )
  );

CREATE POLICY "Team members can create tasks"
  ON public.tasks FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = tasks.project_id 
      AND tm.user_id = auth.uid()
    )
  );

CREATE POLICY "Team members can update tasks"
  ON public.tasks FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = tasks.project_id 
      AND tm.user_id = auth.uid()
    )
  );

CREATE POLICY "Team admins can delete tasks"
  ON public.tasks FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = tasks.project_id 
      AND tm.user_id = auth.uid()
      AND tm.role IN ('owner', 'admin')
    )
  );

-- 3. Fix task_columns table RLS
DROP POLICY IF EXISTS "Allow all operations on task_columns" ON public.task_columns;

CREATE POLICY "Team members can view task columns"
  ON public.task_columns FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = task_columns.project_id 
      AND tm.user_id = auth.uid()
    )
  );

CREATE POLICY "Team admins can manage task columns"
  ON public.task_columns FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM team_members tm
      WHERE tm.project_id = task_columns.project_id 
      AND tm.user_id = auth.uid()
      AND tm.role IN ('owner', 'admin')
    )
  );

-- 4. Fix task_tags table RLS
DROP POLICY IF EXISTS "Allow all operations on task_tags" ON public.task_tags;

CREATE POLICY "Authenticated users can view task tags"
  ON public.task_tags FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can create task tags"
  ON public.task_tags FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update task tags"
  ON public.task_tags FOR UPDATE
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete task tags"
  ON public.task_tags FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- 5. Restrict profiles table - limit PII exposure
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;

CREATE POLICY "Authenticated users can view profiles"
  ON public.profiles FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- 6. Fix log_user_activity function - switch to SECURITY INVOKER
DROP FUNCTION IF EXISTS public.log_user_activity(uuid, text, text, text, uuid, jsonb);

CREATE OR REPLACE FUNCTION public.log_user_activity(
  p_user_id uuid,
  p_action_type text,
  p_entity_type text,
  p_entity_id text,
  p_project_id uuid,
  p_metadata jsonb DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  activity_id UUID;
BEGIN
  -- Verify caller is logging their own activity
  IF auth.uid() != p_user_id THEN
    RAISE EXCEPTION 'Cannot log activity for other users';
  END IF;
  
  -- Verify user is member of the project (if project_id provided)
  IF p_project_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM team_members 
      WHERE project_id = p_project_id 
      AND user_id = auth.uid()
    ) THEN
      RAISE EXCEPTION 'User not authorized for project';
    END IF;
  END IF;
  
  INSERT INTO public.activity_log (
    user_id,
    action_type,
    entity_type, 
    entity_id,
    project_id,
    metadata
  ) VALUES (
    p_user_id,
    p_action_type,
    p_entity_type,
    p_entity_id,
    p_project_id,
    p_metadata
  ) RETURNING id INTO activity_id;
  
  RETURN activity_id;
END;
$$;