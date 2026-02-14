import { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Package, Trash2, FileCode, Terminal as TerminalIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const CheckPy = () => {
  const [code, setCode] = useState(`# Welcome to CheckPy - Python Code Editor
print("Hello, World!")

# Example: Simple calculation
def calculate_sum(a, b):
    return a + b

result = calculate_sum(5, 3)
print(f"Sum: {result}")
`);
  const [isRunning, setIsRunning] = useState(false);
  const [libraryName, setLibraryName] = useState("");
  const [installedLibs, setInstalledLibs] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const terminalInstance = useRef<Terminal | null>(null);
  const fitAddon = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (terminalRef.current && !terminalInstance.current) {
      const terminal = new Terminal({
        cursorBlink: true,
        theme: {
          background: "#1e1e1e",
          foreground: "#d4d4d4",
          cursor: "#ffffff",
          black: "#000000",
          red: "#cd3131",
          green: "#0dbc79",
          yellow: "#e5e510",
          blue: "#2472c8",
          magenta: "#bc3fbc",
          cyan: "#11a8cd",
          white: "#e5e5e5",
        },
        fontSize: 14,
        fontFamily: "Consolas, 'Courier New', monospace",
      });

      fitAddon.current = new FitAddon();
      terminal.loadAddon(fitAddon.current);
      terminal.open(terminalRef.current);
      fitAddon.current.fit();

      terminal.writeln("CheckPy Terminal v1.0.0");
      terminal.writeln("Python 3.11.0 ready");
      terminal.writeln("Type your commands or click 'Run Py' to execute code");
      terminal.writeln("");

      terminalInstance.current = terminal;

      const handleResize = () => {
        if (fitAddon.current) {
          fitAddon.current.fit();
        }
      };

      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        terminal.dispose();
      };
    }
  }, []);

  const writeToTerminal = (text: string, isError: boolean = false) => {
    if (terminalInstance.current) {
      const lines = text.split("\n");
      lines.forEach((line) => {
        if (isError) {
          terminalInstance.current?.writeln(`\x1b[31m${line}\x1b[0m`);
        } else {
          terminalInstance.current?.writeln(line);
        }
      });
    }
  };

  const runPythonCode = async () => {
    if (!code.trim()) {
      toast.error("Please write some code first");
      return;
    }

    setIsRunning(true);
    writeToTerminal("\n>>> Running Python script...");

    try {
      const { data, error } = await supabase.functions.invoke("execute-python", {
        body: { code, libraries: installedLibs },
      });

      if (error) throw error;

      if (data.error) {
        writeToTerminal(data.error, true);
        toast.error("Execution failed");
      } else {
        writeToTerminal(data.output || "Script executed successfully");
        toast.success("Code executed successfully");
      }
    } catch (error: any) {
      writeToTerminal(`Error: ${error.message}`, true);
      toast.error("Failed to execute code");
    } finally {
      setIsRunning(false);
      writeToTerminal("");
    }
  };

  const installLibrary = async () => {
    if (!libraryName.trim()) {
      toast.error("Please enter a library name");
      return;
    }

    writeToTerminal(`\n>>> Installing ${libraryName}...`);

    try {
      const { data, error } = await supabase.functions.invoke("execute-python", {
        body: { 
          code: "", 
          libraries: [...installedLibs, libraryName],
          installOnly: true 
        },
      });

      if (error) throw error;

      if (data.error) {
        writeToTerminal(data.error, true);
        toast.error("Installation failed");
      } else {
        setInstalledLibs([...installedLibs, libraryName]);
        writeToTerminal(`Successfully installed ${libraryName}`);
        toast.success(`${libraryName} installed`);
        setLibraryName("");
      }
    } catch (error: any) {
      writeToTerminal(`Error: ${error.message}`, true);
      toast.error("Failed to install library");
    }
  };

  const clearTerminal = () => {
    if (terminalInstance.current) {
      terminalInstance.current.clear();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e]">
      {/* Top Bar */}
      <div className="h-12 bg-[#323233] border-b border-[#3c3c3c] flex items-center px-4 gap-4">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#3794ff]" />
          <span className="text-white font-medium">CheckPy Editor</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Input
            value={libraryName}
            onChange={(e) => setLibraryName(e.target.value)}
            placeholder="Library name (e.g., requests)"
            className="w-48 h-8 bg-[#3c3c3c] border-[#3c3c3c] text-white"
            onKeyDown={(e) => e.key === "Enter" && installLibrary()}
          />
          <Button
            onClick={installLibrary}
            size="sm"
            variant="outline"
            className="h-8 bg-[#0e639c] hover:bg-[#1177bb] text-white border-none"
          >
            <Package className="w-4 h-4 mr-1" />
            Install
          </Button>
          <Button
            onClick={runPythonCode}
            disabled={isRunning}
            size="sm"
            className="h-8 bg-[#16825d] hover:bg-[#1a9870] text-white"
          >
            <Play className="w-4 h-4 mr-1" />
            {isRunning ? "Running..." : "Run Py"}
          </Button>
        </div>
      </div>

      {/* Editor and Terminal Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Code Editor */}
        <div className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 14,
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 4,
              wordWrap: "on",
            }}
          />
        </div>

        {/* Terminal */}
        <div className="h-64 border-t border-[#3c3c3c] flex flex-col">
          <div className="h-8 bg-[#323233] flex items-center px-4 gap-2 justify-between">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4 text-white" />
              <span className="text-white text-sm">Terminal</span>
            </div>
            <div className="flex gap-2">
              {installedLibs.length > 0 && (
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <span>Installed: {installedLibs.join(", ")}</span>
                </div>
              )}
              <Button
                onClick={clearTerminal}
                size="sm"
                variant="ghost"
                className="h-6 text-gray-400 hover:text-white"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <div ref={terminalRef} className="flex-1 bg-[#1e1e1e] p-2" />
        </div>
      </div>
    </div>
  );
};

export default CheckPy;
