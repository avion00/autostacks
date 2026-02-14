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
      return new Response(JSON.stringify({ error: 'Missing authorization header', suggestions: [] }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { taskTitle, projectContext } = await req.json();

    // Validate inputs
    if (!taskTitle || typeof taskTitle !== 'string') {
      return new Response(JSON.stringify({ error: 'Invalid task title', suggestions: [] }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (taskTitle.length > 500) {
      return new Response(JSON.stringify({ error: 'Task title too long', suggestions: [] }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Generating AI suggestions for task:', taskTitle);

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
      return new Response(JSON.stringify({ error: 'Unauthorized', suggestions: [] }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Mock AI suggestions (in a real app, you'd call OpenAI API here)
    const suggestions = [
      {
        description: `Break down "${taskTitle}" into smaller, actionable subtasks with clear deliverables`,
        priority: 'high',
        estimatedHours: 8
      },
      {
        description: `Research best practices and create a comprehensive plan for "${taskTitle}"`,
        priority: 'medium', 
        estimatedHours: 4
      },
      {
        description: `Set up proper tracking and success metrics for "${taskTitle}"`,
        priority: 'medium',
        estimatedHours: 2
      }
    ];

    // Log the suggestion generation
    const { error: logError } = await supabase
      .from('tasks')
      .select('id')
      .limit(1);

    if (logError) {
      console.error('Database connection test failed:', logError);
    }

    return new Response(JSON.stringify({ 
      suggestions,
      projectContext,
      generatedAt: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-task-suggestions function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(JSON.stringify({ 
      error: errorMessage,
      suggestions: []
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});