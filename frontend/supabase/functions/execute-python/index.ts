import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { code, libraries = [], installOnly = false } = await req.json();
    
    console.log('Executing Python code with libraries:', libraries);

    // Create a temporary Python file
    const pythonFile = await Deno.makeTempFile({ suffix: '.py' });
    
    if (!installOnly && code) {
      await Deno.writeTextFile(pythonFile, code);
    }

    let output = '';
    let error = '';

    try {
      // Install libraries if provided
      if (libraries.length > 0) {
        for (const lib of libraries) {
          console.log(`Installing library: ${lib}`);
          const installCmd = new Deno.Command('pip3', {
            args: ['install', lib, '--user', '--quiet'],
            stdout: 'piped',
            stderr: 'piped',
          });

          const installProcess = installCmd.spawn();
          const installResult = await installProcess.output();
          
          if (!installResult.success) {
            const installError = new TextDecoder().decode(installResult.stderr);
            console.error(`Failed to install ${lib}:`, installError);
            error += `Failed to install ${lib}: ${installError}\n`;
          } else {
            output += `Successfully installed ${lib}\n`;
          }
        }
      }

      // If installOnly mode, return after installing libraries
      if (installOnly) {
        return new Response(
          JSON.stringify({ output, error: error || null }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Execute the Python code
      if (code) {
        console.log('Running Python script...');
        const runCmd = new Deno.Command('python3', {
          args: [pythonFile],
          stdout: 'piped',
          stderr: 'piped',
        });

        const runProcess = runCmd.spawn();
        const runResult = await runProcess.output();

        const stdout = new TextDecoder().decode(runResult.stdout);
        const stderr = new TextDecoder().decode(runResult.stderr);

        if (!runResult.success) {
          error += stderr || 'Script execution failed';
        } else {
          output += stdout || 'Script executed successfully with no output';
        }
      }

      // Clean up
      await Deno.remove(pythonFile);

      return new Response(
        JSON.stringify({ 
          output: output.trim() || null, 
          error: error.trim() || null 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );

    } catch (execError: any) {
      console.error('Execution error:', execError);
      
      // Clean up
      try {
        await Deno.remove(pythonFile);
      } catch {}

      return new Response(
        JSON.stringify({ 
          output: null, 
          error: execError.message || 'Failed to execute Python code' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

  } catch (error: any) {
    console.error('Error in execute-python function:', error);
    return new Response(
      JSON.stringify({ 
        output: null, 
        error: error.message || 'Internal server error' 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
