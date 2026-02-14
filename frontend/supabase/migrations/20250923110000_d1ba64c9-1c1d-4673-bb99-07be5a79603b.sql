-- Create activity_log table for tracking user actions
CREATE TABLE public.activity_log (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL, -- 'task_created', 'task_updated', 'task_completed', 'comment_added', 'file_uploaded'
  entity_type TEXT NOT NULL, -- 'task', 'project', 'comment', 'file'
  entity_id TEXT NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create project_analytics table for storing calculated metrics
CREATE TABLE public.project_analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  metric_name TEXT NOT NULL, -- 'completion_rate', 'avg_task_duration', 'team_velocity'
  metric_value NUMERIC NOT NULL,
  calculation_date DATE NOT NULL DEFAULT CURRENT_DATE,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(project_id, metric_name, calculation_date)
);

-- Create user_preferences table for storing user settings
CREATE TABLE public.user_preferences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  email_notifications BOOLEAN NOT NULL DEFAULT true,
  push_notifications BOOLEAN NOT NULL DEFAULT true,
  theme TEXT NOT NULL DEFAULT 'system', -- 'light', 'dark', 'system'
  timezone TEXT NOT NULL DEFAULT 'UTC',
  language TEXT NOT NULL DEFAULT 'en',
  dashboard_layout JSONB DEFAULT '{"layout": "default"}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for activity_log
CREATE POLICY "Users can view project activity logs"
ON public.activity_log 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.project_id = activity_log.project_id 
    AND tm.user_id = auth.uid()
  )
);

CREATE POLICY "Users can create activity logs"
ON public.activity_log 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for project_analytics
CREATE POLICY "Team members can view project analytics"
ON public.project_analytics 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.project_id = project_analytics.project_id 
    AND tm.user_id = auth.uid()
  )
);

CREATE POLICY "Project admins can manage analytics"
ON public.project_analytics 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.project_id = project_analytics.project_id 
    AND tm.user_id = auth.uid() 
    AND tm.role IN ('owner', 'admin')
  )
);

-- Create RLS policies for user_preferences
CREATE POLICY "Users can manage their own preferences"
ON public.user_preferences 
FOR ALL 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Add indexes for better performance
CREATE INDEX idx_activity_log_user_id ON public.activity_log(user_id);
CREATE INDEX idx_activity_log_project_id ON public.activity_log(project_id);
CREATE INDEX idx_activity_log_created_at ON public.activity_log(created_at);
CREATE INDEX idx_project_analytics_project_id ON public.project_analytics(project_id);
CREATE INDEX idx_project_analytics_calculation_date ON public.project_analytics(calculation_date);

-- Add trigger for user_preferences timestamps
CREATE TRIGGER update_user_preferences_updated_at
  BEFORE UPDATE ON public.user_preferences
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create a function to log user activities
CREATE OR REPLACE FUNCTION public.log_user_activity(
  p_user_id UUID,
  p_action_type TEXT,
  p_entity_type TEXT,
  p_entity_id TEXT,
  p_project_id UUID,
  p_metadata JSONB DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  activity_id UUID;
BEGIN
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