"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { playClickSound } from "@/utils/audio";
import { Cpu, Briefcase, Award, GraduationCap, ChevronRight, CheckCircle2 } from "lucide-react";

interface Skill {
  name: string;
  level: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export default function About() {
  const [activeTab, setActiveTab] = useState<string>("frontend");

  const skillCategories: Record<string, SkillCategory> = {
    frontend: {
      title: "Frontend Stack",
      icon: <Cpu className="w-5 h-5 text-cyber-cyan" />,
      skills: [
        { name: "React", level: "Senior / Expert" },
        { name: "Next.js (App Router)", level: "Senior / Expert" },
        { name: "TypeScript", level: "Expert" },
        { name: "JavaScript (ES6+)", level: "Expert" },
        { name: "Redux / Toolkit", level: "Advanced" },
        { name: "HTML5 / Semantic CSS", level: "Expert" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Framer Motion", level: "Advanced" },
      ],
    },
    backend: {
      title: "Backend & Databases",
      icon: <Cpu className="w-5 h-5 text-neon-purple" />,
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express.js", level: "Advanced" },
        { name: "MongoDB", level: "Advanced" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "Mongoose", level: "Advanced" },
        { name: "Prisma ORM", level: "Advanced" },
        { name: "REST APIs", level: "Expert" },
        { name: "GraphQL", level: "Intermediate" },
      ],
    },
    cloud: {
      title: "BaaS & Cloud Systems",
      icon: <Cpu className="w-5 h-5 text-matrix-green" />,
      skills: [
        { name: "Firebase", level: "Advanced" },
        { name: "Supabase", level: "Advanced" },
        { name: "AWS S3 / Cognito", level: "Intermediate" },
        { name: "Vercel / Netlify", level: "Expert" },
        { name: "Git / GitHub Actions", level: "Advanced" },
        { name: "Docker", level: "Intermediate" },
      ],
    },
    cms: {
      title: "CMS Core Architectures",
      icon: <Cpu className="w-5 h-5 text-cyber-cyan" />,
      skills: [
        { name: "WordPress (Custom Dev)", level: "Senior / Expert" },
        { name: "Custom WP Theme Dev", level: "Expert" },
        { name: "Custom Plugin Dev", level: "Expert" },
        { name: "WooCommerce APIs", level: "Advanced" },
        { name: "Elementor Pro", level: "Expert" },
        { name: "REST API & Headless WP", level: "Advanced" },
        { name: "SEO & Speed Optimization", level: "Expert" },
      ],
    },
  };

  const experience = [
    {
      role: "Full-Stack & WordPress Developer",
      company: "Exprovia",
      period: "Feb 2026 - Present (4 Months)",
      desc: "Optimizing enterprise web applications, implementing robust state management, and developing high-speed custom themes and plugins.",
      details: [
        "Optimized client web apps to reduce hydration latency and server responses.",
        "Authored custom WordPress themes from scratch and developed bespoke sync plugins.",
        "Engineered global state management nodes and decoupled API integrations."
      ],
      tags: ["Next.js", "WordPress", "Custom Plugins", "PostgreSQL", "State Management"],
      color: "border-cyber-cyan shadow-[0_0_15px_rgba(0,242,254,0.1)]"
    },
    {
      role: "Freelance Software Engineer",
      company: "Digital Uplink Solutions",
      period: "2024 - Jan 2026",
      desc: "Delivered customized high-end web platforms for global clients, focusing on React frontends and headless e-commerce structures.",
      details: [
        "Completed 15+ full-stack and CMS projects with 100% customer satisfaction rates.",
        "Integrated secure Stripe and WooCommerce payment portals for high-traffic sites.",
        "Consulted on SEO and semantic layouts, boosting user engagement metrics by 30%."
      ],
      tags: ["React", "Express.js", "WooCommerce", "MongoDB", "Tailwind CSS"],
      color: "border-neon-purple shadow-[0_0_15px_rgba(155,81,224,0.1)]"
    },
    {
      role: "Junior Web Developer",
      company: "Cyber Systems Hub",
      period: "2023 - 2024",
      desc: "Developed clean, responsive marketing pages, maintained core WordPress installs, and gained deep mastery of JavaScript, CSS grid layouts, and SQL databases.",
      details: [
        "Optimized speed and Core Web Vitals score for existing WP installs.",
        "Authored modular, clean HTML/CSS components for corporate landings."
      ],
      tags: ["JavaScript", "HTML5", "CSS3", "PHP", "WordPress"],
      color: "border-matrix-green shadow-[0_0_15px_rgba(0,255,135,0.1)]"
    }
  ];

  const handleTabChange = (tab: string) => {
    playClickSound();
    setActiveTab(tab);
  };

  return (
    <article className="space-y-20 md:space-y-28">
      {/* SECTION 1: PROFILE SUMMARY (Biography columns flipped) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left: Visual Container with neon shadow */}
        <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
          <div className="relative w-full max-w-[320px] aspect-square rounded-2xl border border-cyber-cyan/30 flex items-center justify-center p-4 bg-[#05050f]/95 backdrop-blur-md shadow-[0_0_25px_rgba(0,242,254,0.25)] overflow-hidden group">
            {/* Visual background lines inside */}
            <div className="absolute inset-0 cyber-grid opacity-10" />
            <div className="w-full h-full border border-dashed border-neon-purple/40 rounded-xl flex flex-col items-center justify-center relative p-1 overflow-hidden group-hover:border-cyber-cyan/60 transition-colors duration-500">
              {/* Spinning visual frame */}
              <div className="absolute inset-0 border-2 border-transparent border-t-matrix-green border-b-matrix-green rounded-xl animate-spin [animation-duration:15s] pointer-events-none opacity-45 z-20" />
              
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <Image 
                  src="/arfan-avatar.png" 
                  alt="Arfan Ahmed Avatar" 
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100 mix-blend-lighten"
                  priority
                />
                {/* Cyberpunk Scanline Overlay */}
                <div className="absolute inset-0 bg-cyber-grid opacity-30 mix-blend-overlay pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05050f] via-[#05050f]/40 to-transparent opacity-90 z-10" />
                
                <div className="absolute bottom-3 left-0 w-full text-center z-30">
                  <div className="font-mono text-xs text-matrix-green tracking-widest mb-0.5 shadow-black drop-shadow-md bg-black/40 inline-block px-2 py-0.5 rounded">
                    ARFAN_AHMED.SYS
                  </div>
                  <div className="font-mono text-[8px] text-cyber-cyan uppercase bg-black/40 inline-block px-1.5 py-0.5 rounded">
                    LOADED_SECTOR: BIOGRAPHY
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Journey Story */}
        <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
          <div className="inline-flex items-center space-x-2 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
            <span>CORE_IDENTITY: DECRYPTED</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-cyber font-black tracking-wide text-white">
            THE BLUEPRINT
          </h1>
          
          <div className="space-y-4 font-sans text-gray-300 font-light leading-relaxed text-sm sm:text-base">
            <p>
              I am <strong className="text-cyber-cyan">Arfan Ahmed</strong>, a full-stack engineer and WordPress architect. With a track record of bridging the gap between design aesthetic and server efficiency, I thrive on writing modular, highly performant codebases.
            </p>
            <p>
              During my tenure at <strong className="text-matrix-green">Exprovia</strong>, I have spearheaded optimization tasks, designed custom plugins that solve legacy database syncing issues, and built next-generation frontends using Next.js. I specialize in crafting digital structures that aren't just fast, but are robustly secure and search engine crawlable.
            </p>
            <p>
              My philosophy: every line of code should serve a business goal, be fully documented, and compile at high speeds. I combine standard full-stack architectures with advanced WordPress engineering to offer the ultimate hybrid solution.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 font-mono text-xs">
            <div className="p-3 bg-[#0a0a14] border border-white/5 rounded flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyber-cyan" />
              <span>Full-Stack Core</span>
            </div>
            <div className="p-3 bg-[#0a0a14] border border-white/5 rounded flex items-center gap-2">
              <Award className="w-4 h-4 text-neon-purple" />
              <span>WP Architect</span>
            </div>
            <div className="p-3 bg-[#0a0a14] border border-white/5 rounded flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-matrix-green" />
              <span>4+ Months Corp</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TIMELINE (Vertical minimalist layout) */}
      <section className="space-y-8">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-cyber-cyan tracking-widest uppercase flex items-center gap-2">
            // EXPERIENCE_CHRONOLOGY
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            EXPERIENCE TIMELINE
          </p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-8 space-y-10">
          {experience.map((item, idx) => (
            <div key={idx} className="relative">
              {/* Timeline dot */}
              <span className="absolute -left-[40px] top-1.5 w-4 h-4 rounded-full bg-[#05050a] border-2 border-cyber-cyan flex items-center justify-center z-10 shadow-[0_0_8px_rgba(0,242,254,0.5)]">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
              </span>

              <div
                className={`cyber-panel p-6 border rounded-lg bg-[#05050f]/80 backdrop-blur-md relative hover:border-cyber-cyan/40 transition-colors duration-300 ${item.color}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-cyber font-bold text-white leading-tight">
                        {item.role}
                      </h3>
                      <p className="text-xs font-tech font-bold text-matrix-green tracking-wider uppercase mt-0.5">
                        {item.company}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-cyber-cyan tracking-widest uppercase">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="space-y-2 border-t border-white/5 pt-3">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-[11px] text-gray-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] font-mono px-1.5 py-0.5 bg-white/5 border border-white/10 text-gray-400 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: DETAILED SKILLS INVENTORY */}
      <section className="space-y-8">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-matrix-green tracking-widest uppercase flex items-center gap-2">
            // TECH_MATRIX
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            SKILLS INVENTORY
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 md:gap-3 border-b border-white/5 pb-4">
          {Object.entries(skillCategories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleTabChange(key)}
              className={`interactive px-4 py-2 text-xs font-mono tracking-widest rounded border transition-all duration-300 flex items-center gap-2 uppercase ${
                activeTab === key
                  ? "border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_12px_rgba(0,242,254,0.2)]"
                  : "border-white/5 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/5"
              }`}
            >
              {value.icon}
              <span>{key}</span>
            </button>
          ))}
        </div>

        {/* Skills content grid */}
        <div className="cyber-panel p-6 border-white/5 rounded-lg bg-[#05050f]/80 backdrop-blur-md min-h-[260px] relative overflow-hidden">
          <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {skillCategories[activeTab].skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="interactive p-3.5 bg-[#0a0a14] border border-white/5 rounded-md hover:border-cyber-cyan/40 hover:shadow-[0_0_10px_rgba(0,242,254,0.1)] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-tech font-bold text-white text-sm tracking-wide group-hover:text-cyber-cyan transition-colors">
                      {skill.name}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-cyber-cyan group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    {skill.level}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </article>
  );
}
