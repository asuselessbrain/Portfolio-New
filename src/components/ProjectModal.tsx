"use client";

import { motion } from "framer-motion";
import { X, ExternalLink, Database, Cpu, HardDrive, Terminal } from "lucide-react";
import { playClickSound } from "@/utils/audio";
import { Project } from "./ProjectCard";
import Image from "next/image";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!project || !mounted) return null;

  const handleClose = () => {
    playClickSound();
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9990] flex items-start justify-center p-4 pt-20">
      {/* Overlay background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 bg-[#05050a]/90 backdrop-blur-md z-50"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="w-full max-w-3xl bg-[#0a0a14] border border-cyber-cyan/40 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,242,254,0.2)] z-50 max-h-[85vh] flex flex-col relative"
      >
        {/* Glow scanlines inside modal */}
        <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

        {/* Modal Header */}
        <div className="p-5 border-b border-white/5 bg-[#0e0e1a] flex items-center justify-between relative">
          <div className="flex items-center space-x-3">
            <Terminal className="w-5 h-5 text-cyber-cyan" />
            <div>
              <span className="text-[9px] font-mono text-neon-purple tracking-widest block uppercase">
                ARCH_BLUEPRINT // {project.category.toUpperCase()}
              </span>
              <h2 className="text-xl font-cyber font-bold text-white leading-tight">
                {project.title}
              </h2>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-white/5 rounded border border-white/10 hover:border-white/20 transition-all text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          {/* Featured Image Preview */}
          {project.image && (
            <div className="w-full h-64 sm:h-72 rounded-lg overflow-hidden mb-2 group relative border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <Image 
                src={project.image} 
                alt={project.title} 
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover object-center transition-all duration-[4000ms] ease-in-out group-hover:object-bottom" 
              />
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]" />
            </div>
          )}
          {/* Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono text-matrix-green tracking-widest uppercase">
              {/* PROJECT_OVERVIEW */}
            </h3>
            <p className="text-sm text-gray-300 font-sans leading-relaxed">
              {project.desc}
            </p>
          </div>

          {/* Architecture Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-b border-white/5 py-6 my-4">
            
            {/* Frontend tech specs */}
            <div className="p-4 bg-white/5 border border-white/5 rounded-lg flex flex-col space-y-2">
              <div className="flex items-center gap-2 text-cyber-cyan">
                <Cpu className="w-4 h-4" />
                <span className="text-xs font-cyber font-bold tracking-wider">FRONTEND_LAYER</span>
              </div>
              <p className="text-xs text-gray-300 font-mono">
                {project.archDetails.frontend}
              </p>
            </div>

            {/* Backend api specs */}
            <div className="p-4 bg-white/5 border border-white/5 rounded-lg flex flex-col space-y-2">
              <div className="flex items-center gap-2 text-neon-purple">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-cyber font-bold tracking-wider">BACKEND_LAYER</span>
              </div>
              <p className="text-xs text-gray-300 font-mono">
                {project.archDetails.backend}
              </p>
            </div>

            {/* Database storage specs */}
            <div className="p-4 bg-white/5 border border-white/5 rounded-lg flex flex-col space-y-2">
              <div className="flex items-center gap-2 text-matrix-green">
                <Database className="w-4 h-4" />
                <span className="text-xs font-cyber font-bold tracking-wider">DATABASE_STORE</span>
              </div>
              <p className="text-xs text-gray-300 font-mono">
                {project.archDetails.database}
              </p>
            </div>

          </div>

          {/* Core Implementations List */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono text-cyber-cyan tracking-widest uppercase">
              {/* CORE_IMPLEMENTATIONS */}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.archDetails.detailsList.map((detail, idx) => (
                <li
                  key={idx}
                  className="text-xs text-gray-400 flex items-start gap-2 bg-white/[0.02] p-2.5 rounded border border-white/5"
                >
                  <HardDrive className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-white/5 bg-[#0e0e1a] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[9px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex space-x-3">
            {project.gitUrl && (
              <a
                href={project.gitUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="px-4 py-2 border border-gray-700 hover:border-white text-gray-300 hover:text-white rounded text-xs font-cyber font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB_REPO</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="px-4 py-2 bg-gradient-to-r from-cyber-cyan to-cyber-blue hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] text-black font-cyber font-bold rounded text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LIVE_SYSTEM</span>
              </a>
            )}
          </div>
        </div>

      </motion.div>
    </div>,
    document.body
  );
}
