"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, Shield, Play } from "lucide-react";
import { playClickSound, playHoverSound } from "@/utils/audio";

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "success";
}

export default function TerminalWidget() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "INITIALIZING_SECURE_SHELL_V1.2.6...", type: "success" },
    { text: "WELCOME, VISITOR. ENTER 'help' TO VIEW COMMAND LIST.", type: "output" },
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Play terminal keyboard click sound
    if (e.key.length === 1 || e.key === "Backspace") {
      playHoverSound();
    }

    if (e.key === "Enter") {
      playClickSound();
      const command = input.trim().toLowerCase();
      const newHistory = [...history, { text: `guest@arfan.dev:~$ ${input}`, type: "input" as const }];

      if (command) {
        processCommand(command, newHistory);
      } else {
        setHistory(newHistory);
      }
      setInput("");
    }
  };

  const processCommand = (cmd: string, currentHistory: TerminalLine[]) => {
    const parts = cmd.split(" ");
    const mainCommand = parts[0];

    switch (mainCommand) {
      case "help":
        setHistory([
          ...currentHistory,
          { text: "AVAILABLE UTILITIES:", type: "success" },
          { text: "  about      - Display background details on Arfan Ahmed.", type: "output" },
          { text: "  skills     - Index of technical framework masteries.", type: "output" },
          { text: "  projects   - Summary of signature active portfolio files.", type: "output" },
          { text: "  contact    - Retrieve social endpoints.", type: "output" },
          { text: "  clear      - Wipe terminal history logs.", type: "output" },
          { text: "  help       - Display this assistance matrix.", type: "output" },
        ]);
        break;

      case "about":
        setHistory([
          ...currentHistory,
          { text: "ARFAN AHMED // FULL-STACK & WORDPRESS ARCHITECT", type: "success" },
          { text: "  Exp level: Senior-level developer with 4+ months at Exprovia.", type: "output" },
          { text: "  Specialty: Building high-performance Next.js architectures bridged with complex custom WordPress theme and plugin developments.", type: "output" },
          { text: "  Philosophy: Code clean. Speed matters. Build it right.", type: "output" },
        ]);
        break;

      case "skills":
        setHistory([
          ...currentHistory,
          { text: "SKILLS_MATRIX_INDEX:", type: "success" },
          { text: "  FRONTEND : Next.js, React, TypeScript, Redux, Tailwind CSS, Framer Motion", type: "output" },
          { text: "  BACKEND  : Node.js, Express.js, REST APIs, GraphQL, Apollo", type: "output" },
          { text: "  DATABASE : MongoDB, PostgreSQL, Mongoose, Prisma ORM", type: "output" },
          { text: "  CMS_CORE : WordPress (Theme/Plugin Custom Development), WooCommerce", type: "output" },
        ]);
        break;

      case "projects":
        setHistory([
          ...currentHistory,
          { text: "SIGNATURE_ARCHIVE_MOCK:", type: "success" },
          { text: "  proj_01: Exprovia Corporate Hub [WordPress theme/sync system]", type: "output" },
          { text: "  proj_02: Cyberpunk 3D Portfolio [Next.js + Three.js + Web Audio]", type: "output" },
          { text: "  proj_03: Decoupled E-Commerce Store [Next.js + WooCommerce + GraphQL]", type: "output" },
          { text: "  Enter 'contact' to request custom code walkthroughs.", type: "output" },
        ]);
        break;

      case "contact":
        setHistory([
          ...currentHistory,
          { text: "COMMUNICATION_UPLINKS:", type: "success" },
          { text: "  EMAIL    : contact@arfan.dev", type: "output" },
          { text: "  LINKEDIN : linkedin.com/in/arfan-ahmed", type: "output" },
          { text: "  GITHUB   : github.com/arfan-ahmed", type: "output" },
          { text: "  WHATSAPP : +880 1XXX-XXXXXX", type: "output" },
        ]);
        break;

      case "clear":
        setHistory([]);
        break;

      default:
        setHistory([
          ...currentHistory,
          { text: `SHELL ERROR: Command '${cmd}' not recognized.`, type: "error" },
          { text: "Type 'help' for available instruction keys.", type: "output" },
        ]);
        break;
    }
  };

  return (
    <div 
      onClick={handleTerminalClick}
      className="w-full bg-[#05050f]/90 border border-cyber-cyan/30 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(0,242,254,0.05)] cursor-text flex flex-col min-h-[300px] h-[340px]"
    >
      {/* Terminal Title Bar */}
      <div className="bg-[#0e0e1a] border-b border-white/5 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-cyber-cyan" />
          <span className="font-mono text-xs text-gray-400 tracking-wider">
            GUEST_SHELL // SYS_CONNECT
          </span>
        </div>
        
        {/* Mock window buttons */}
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/30 border border-red-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 border border-yellow-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/30 border border-green-500/50" />
        </div>
      </div>

      {/* Terminal Log Console */}
      <div className="p-4 overflow-y-auto flex-grow font-mono text-xs space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {history.map((line, idx) => (
          <div 
            key={idx} 
            className={`whitespace-pre-wrap ${
              line.type === "input" 
                ? "text-white" 
                : line.type === "error" 
                ? "text-red-400 font-bold" 
                : line.type === "success" 
                ? "text-matrix-green font-bold" 
                : "text-gray-400"
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Prompt input field */}
      <div className="bg-[#030308] border-t border-white/5 px-4 py-2.5 flex items-center gap-1.5">
        <span className="font-mono text-xs text-cyber-cyan">guest@arfan.dev:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-grow bg-transparent outline-none border-none text-xs text-white font-mono placeholder:text-gray-700"
          placeholder="type help..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        <Play className="w-3 h-3 text-gray-600 animate-pulse" />
      </div>
    </div>
  );
}
