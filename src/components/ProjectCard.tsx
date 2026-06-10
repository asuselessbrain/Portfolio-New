"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ExternalLink, Terminal, HelpCircle } from "lucide-react";
import { playClickSound } from "@/utils/audio";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export interface Project {
  id: string;
  title: string;
  category: string; // 'fullstack', 'frontend', 'backend', 'wordpress'
  image?: string;
  tags: string[];
  desc: string;
  demoUrl: string;
  gitUrl: string;
  archDetails: {
    frontend: string;
    backend: string;
    database: string;
    detailsList: string[];
  };
}

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  // Motion values for 3D tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Easing spring values for high stability tilt
  const springX = useSpring(x, { damping: 20, stiffness: 200 });
  const springY = useSpring(y, { damping: 20, stiffness: 200 });

  const rotateX = useTransform(springY, [-150, 150], [8, -8]);
  const rotateY = useTransform(springX, [-150, 150], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position of cursor relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCardClick = () => {
    playClickSound();
    onSelect(project);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="interactive h-full bg-[#05050f]/80 backdrop-blur-md border border-white/5 hover:border-cyber-cyan/40 rounded-lg overflow-hidden flex flex-col group transition-colors duration-300 relative shadow-lg"
    >
      {/* Decorative top grid bar */}
      <div className="h-1 w-full bg-gradient-to-r from-cyber-cyan via-neon-purple to-matrix-green opacity-40 group-hover:opacity-100 transition-opacity" />

      {/* Cyber Panel lines inside */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/20 group-hover:border-cyber-cyan pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/20 group-hover:border-neon-purple pointer-events-none" />

      <div className="p-5 flex-grow flex flex-col justify-between space-y-4" style={{ transform: "translateZ(20px)" }}>
        
        {/* Title & Tag */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[9px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 rounded uppercase tracking-wider text-cyber-cyan">
              {project.category}
            </span>
            <span className="text-[9px] font-mono text-gray-500">
              ID: // {project.id.toUpperCase()}
            </span>
          </div>

          <h3 className="text-lg font-cyber font-black tracking-wide text-white group-hover:text-cyber-cyan transition-colors line-clamp-1">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-400 font-sans leading-relaxed line-clamp-3">
          {project.desc}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 py-1">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[9px] font-mono px-1.5 py-0.5 bg-white/5 border border-white/10 text-gray-300 rounded hover:border-cyber-cyan/30 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
          {/* Card Trigger Details */}
          <button
            onClick={handleCardClick}
            className="text-[10px] font-mono text-matrix-green hover:underline flex items-center gap-1 uppercase"
          >
            <Terminal className="w-3.5 h-3.5" /> ARCHITECTURE_DETAILS
          </button>

          {/* Links */}
          <div className="flex items-center space-x-3">
            {project.gitUrl && (
              <a
                href={project.gitUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound();
                }}
                className="text-gray-400 hover:text-white transition-colors"
                title="View GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound();
                }}
                className="text-gray-400 hover:text-cyber-cyan transition-colors"
                title="View Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
