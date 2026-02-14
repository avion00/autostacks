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
      return new Response(JSON.stringify({ error: 'Missing authorization header', success: false }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { type, title, message, userId, taskId } = await req.json();

    // Validate required fields
    if (!type || !title || !message || !userId) {
      return new Response(JSON.stringify({ error: 'Missing required fields', success: false }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate input lengths
    if (title.length > 100 || message.length > 1000) {
      return new Response(JSON.stringify({ error: 'Title or message too long', success: false }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate notification type
    const validTypes = ['info', 'warning', 'error', 'success'];
    if (!validTypes.includes(type)) {
      return new Response(JSON.stringify({ error: 'Invalid notification type', success: false }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Sending notification:', { type, title, userId });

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
      return new Response(JSON.stringify({ error: 'Unauthorized', success: false }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // In a real app, you would:
    // 1. Send push notifications
    // 2. Send email notifications 
    // 3. Send in-app notifications
    // 4. Log to notification history

    const notification = {
      id: crypto.randomUUID(),
      type,
      title,
      message,
      userId,
      taskId,
      status: 'sent',
      sentAt: new Date().toISOString(),
      channels: ['in-app', 'email'] // Mock channels
    };

    // Simulate notification delivery
    const deliveryResults = {
      'in-app': { success: true, messageId: 'msg_' + Math.random().toString(36).substr(2, 9) },
      'email': { success: true, messageId: 'email_' + Math.random().toString(36).substr(2, 9) }
    };

    console.log('Notification sent successfully:', notification.id);

    return new Response(JSON.stringify({ 
      notification,
      deliveryResults,
      success: true
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in send-notification function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(JSON.stringify({ 
      error: errorMessage,
      success: false
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});