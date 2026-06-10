"use client";

import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import CanvasBackground from "./CanvasBackground";
import CustomCursor from "./CustomCursor";
import PageTransition from "./PageTransition";
import { Mail, ShieldAlert } from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {

  return (
    <div className="flex flex-col min-h-screen relative text-foreground selection:bg-cyber-cyan/30 selection:text-white">
      {/* 3D background visual controller */}
      <CanvasBackground enabled={true} />

      {/* Cyberpunk Custom cursor */}
      <CustomCursor />

      {/* Sticky futuristic top Navbar */}
      <Navbar />

      {/* Main content body with slide transitions */}
      <main className="flex-grow pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10">
        <PageTransition>{children}</PageTransition>
      </main>

      {/* Futuristic Semantic Footer */}
      <footer className="w-full border-t border-white/5 bg-[#05050a]/90 backdrop-blur-md py-8 px-6 z-20 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Diagnostic panel */}
          <div className="flex flex-col items-center md:items-start space-y-1.5">
            <div className="text-xs font-mono text-gray-500 tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-matrix-green animate-pulse" />
              SYSTEM_CORE: ONLINE_RUNNING
            </div>
            <div className="text-[10px] font-mono text-gray-600">
              © {new Date().getFullYear()} ARFAN AHMED. ALL RIGHTS RESERVED. PROTOCOL_SECURED_SSL
            </div>
          </div>

          {/* Social connections panel */}
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyber-cyan transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyber-cyan transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:contact@arfan.dev"
              className="text-gray-400 hover:text-cyber-cyan transition-colors"
              title="Email Uplink"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Compliance widget */}
          <div className="text-xs font-mono text-gray-500 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-neon-purple" />
            SECURITY_LEVEL: LEVEL_5_ADMIN
          </div>
        </div>
      </footer>
    </div>
  );
}
