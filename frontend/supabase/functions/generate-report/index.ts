import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify JWT token and get authenticated user
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing authorization header', report: null }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { projectId, reportType, dateRange } = await req.json();

    // Validate inputs
    if (!projectId || !reportType) {
      return new Response(JSON.stringify({ error: 'Missing required fields', report: null }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate UUID format for projectId
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(projectId)) {
      return new Response(JSON.stringify({ error: 'Invalid project ID format', report: null }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Generating report:', { projectId, reportType, dateRange });

    // Create supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    // Verify the user is authenticated
    const jwt = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(jwt);
    
    if (authError || !user) {
      console.error('Authentication failed:', authError);
      return new Response(JSON.stringify({ error: 'Unauthorized', report: null }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify user has access to this project
    const { data: teamMember } = await supabase
      .from('team_members')
      .select('id')
      .eq('project_id', projectId)
      .eq('user_id', user.id)
      .single();

    if (!teamMember) {
      return new Response(JSON.stringify({ error: 'Access denied to project', report: null }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Fetch project data
    const { data: project } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single();

    // Fetch tasks data
    const { data: tasks } = await supabase
      .from('tasks')
      .select(`
        *,
        task_tags (label, color),
        task_columns (title, color)
      `)
      .eq('project_id', projectId);

    // Generate report data
    const totalTasks = tasks?.length || 0;
    const completedTasks = tasks?.filter(task => 
      task.progress_completed === task.progress_total
    ).length || 0;
    
    const tasksByColumn = tasks?.reduce((acc: any, task: any) => {
      const columnTitle = task.task_columns?.title || 'Unknown';
      acc[columnTitle] = (acc[columnTitle] || 0) + 1;
      return acc;
    }, {}) || {};

    const tasksByTag = tasks?.reduce((acc: any, task: any) => {
      const tagLabel = task.task_tags?.label || 'No Tag';
      acc[tagLabel] = (acc[tagLabel] || 0) + 1;
      return acc;
    }, {}) || {};

    const report = {
      id: crypto.randomUUID(),
      projectId,
      projectName: project?.title || 'Unknown Project',
      reportType,
      dateRange,
      generatedAt: new Date().toISOString(),
      summary: {
        totalTasks,
        completedTasks,
        completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
        inProgress: (tasksByColumn['In Progress'] || 0),
        inReview: (tasksByColumn['In Review'] || 0)
      },
      breakdown: {
        byStatus: tasksByColumn,
        byTag: tasksByTag
      },
      recommendations: [
        'Consider breaking down large tasks into smaller subtasks',
        'Review tasks in "In Review" status to prevent bottlenecks',
        'Ensure proper task assignment distribution across team members'
      ]
    };

    console.log('Report generated successfully:', report.id);

    return new Response(JSON.stringify(report), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in generate-report function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(JSON.stringify({ 
      error: errorMessage,
      report: null
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});