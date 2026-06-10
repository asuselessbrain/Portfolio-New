"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { playClickSound, playHoverSound } from "@/utils/audio";
import TypingText from "@/components/TypingText";
import {
  ArrowRight,
  Download,
  Server,
  Database,
  Globe,
  Cpu,
  ShieldCheck,
  Layers,
  Code,
  TrendingUp,
  Lock,
  ExternalLink,
  Terminal,
  Quote,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Custom Github Icon
const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);

  const services = [
    {
      icon: <Server className="w-6 h-6 text-cyber-cyan" />,
      title: "Full-Stack Applications",
      desc: "Architecting high-performance digital systems leveraging Next.js (App Router), React, TypeScript, Node.js, and Express.",
      techs: ["Next.js", "React", "TypeScript", "Node.js"]
    },
    {
      icon: <Database className="w-6 h-6 text-neon-purple" />,
      title: "Database & Backend Architecture",
      desc: "Designing secure, relational, and non-relational database schemas using PostgreSQL, MongoDB, Prisma ORM, and Mongoose.",
      techs: ["PostgreSQL", "MongoDB", "Prisma", "REST APIs"]
    },
    {
      icon: <Globe className="w-6 h-6 text-matrix-green" />,
      title: "Custom CMS Solutions",
      desc: "Building corporate-grade WordPress architectures, bespoke plugins, custom ACF themes, and decoupled headless CMS nodes.",
      techs: ["WordPress", "Bespoke Plugins", "WooCommerce", "Headless WP"]
    }
  ];

  const techStack = [
    { name: "React", level: "Expert" },
    { name: "Next.js", level: "Senior" },
    { name: "TypeScript", level: "Expert" },
    { name: "Node.js", level: "Advanced" },
    { name: "PostgreSQL", level: "Advanced" },
    { name: "MongoDB", level: "Advanced" },
    { name: "Prisma", level: "Advanced" },
    { name: "Firebase", level: "Advanced" },
    { name: "Supabase", level: "Advanced" },
    { name: "WordPress", level: "Expert" }
  ];

  const featuredProjects = [
    {
      title: "Exprovia Corporate Hub",
      category: "WordPress Development",
      tags: ["WordPress", "PHP", "Tailwind CSS", "REST API"],
      desc: "Enterprise platform with a custom theme and sync plugins linking legacy inventory databases with WooCommerce.",
      demoUrl: "https://exprovia.de",
      gitUrl: ""
    },
    {
      title: "Headless E-Commerce Store",
      category: "Full-Stack Application",
      tags: ["Next.js", "GraphQL", "WooCommerce", "Tailwind CSS"],
      desc: "Decoupled storefront pulling product inventories dynamically via GraphQL pipelines and processing checkouts securely.",
      demoUrl: "https://demo-shop.arfan.dev",
      gitUrl: "https://github.com"
    },
    {
      title: "Sync Middleware Engine",
      category: "Backend Integration",
      tags: ["Node.js", "Express.js", "MongoDB", "Prisma"],
      desc: "A microservice cluster automating data telemetry and lead processing to enterprise CRM gateways with fault fallback paths.",
      demoUrl: "",
      gitUrl: "https://github.com"
    }
  ];

  const workflowSteps = [
    {
      icon: <Globe className="w-5 h-5 text-cyber-cyan" />,
      title: "1. Architecture & Design",
      desc: "Mapping domain microservices, optimizing database ERD schemas, and planning the API contracts to ensure complete system decoupling."
    },
    {
      icon: <Code className="w-5 h-5 text-neon-purple" />,
      title: "2. Clean Coding & Type Safety",
      desc: "Developing with strict TypeScript rules, reusable hooks, semantic modules, and detailed logging configurations for early error interception."
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-matrix-green" />,
      title: "3. Optimization & SEO",
      desc: "Refining Next.js server-side renders, auditing Core Web Vitals parameters, configuring metadata graphs, and compressing files for speed."
    },
    {
      icon: <Lock className="w-5 h-5 text-cyber-cyan" />,
      title: "4. Secure Deployment",
      desc: "Deploying dockerized containers via GitHub Actions pipelines with environment security checks, cloud WAF setups, and SSL protocols."
    }
  ];

  const philosophyQuotes = [
    {
      text: "Simplicity is the soul of efficiency. I design full-stack structures with maximum code reuse, type safety, and zero structural overhead.",
      author: "Engineering Philosophy",
      role: "Core Practice"
    },
    {
      text: "Arfan's code refactoring at Exprovia was surgical. He reduced Next.js build times and optimized WooCommerce sync queries by over 40%.",
      author: "Technical Peer Review",
      role: "Exprovia Verification Audit"
    },
    {
      text: "A project isn't complete when it runs; it is complete when it is secure, responsive, accessible, and fully indexed by crawler robots.",
      author: "Code Quality Mandate",
      role: "SEO & Accessibility Core"
    }
  ];

  const handleNextQuote = () => {
    playClickSound();
    setActiveQuote((prev) => (prev + 1) % philosophyQuotes.length);
  };

  const handlePrevQuote = () => {
    playClickSound();
    setActiveQuote((prev) => (prev - 1 + philosophyQuotes.length) % philosophyQuotes.length);
  };

  return (
    <article className="space-y-24 md:space-y-36 relative">

      {/* 1. HERO SECTION */}
      <section className="min-h-[80vh] flex flex-col justify-center relative">
        {/* Subtle grid lines under Hero */}
        <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-6 z-10">
            <div className="inline-flex items-center space-x-2 bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
              <span>CORE_SYSTEM: ACTIVE</span>
            </div>

            <TypingText />

            <h2 className="text-xl sm:text-2xl font-tech font-bold text-gray-300 tracking-wide max-w-2xl leading-relaxed">
              Crafting scalable backend architectures and pixel-perfect frontends.
            </h2>

            <p className="text-gray-400 text-sm sm:text-base max-w-xl font-sans font-light leading-relaxed">
              Full-Stack Developer and WordPress Expert with a focus on type safety, speed optimization, and decoupled head architectures.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/projects"
                onClick={() => playClickSound()}
                onMouseEnter={() => playHoverSound()}
                className="interactive px-6 py-3.5 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-cyber font-bold tracking-widest text-xs uppercase rounded neon-btn shadow-[0_0_15px_rgba(0,242,254,0.3)] hover:shadow-[0_0_25px_rgba(0,242,254,0.6)] transition-all duration-300 flex items-center gap-2"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="/resume.pdf"
                download="Arfan_Ahmed_Resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  playClickSound();
                  alert("DOWNLOADING_ARCHIVE: Arfan_Ahmed_Resume.pdf [SYSTEM OK]");
                }}
                onMouseEnter={() => playHoverSound()}
                className="interactive px-6 py-3.5 border border-neon-purple/50 text-neon-purple hover:text-white hover:bg-neon-purple/10 font-cyber font-bold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD_RESUME</span>
              </a>
            </div>
          </div>

          {/* Right Floating Console */}
          <div className="lg:col-span-4 hidden lg:block z-10">
            <div className="cyber-panel p-6 border-white/5 rounded-lg shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-xs text-cyber-cyan tracking-widest">SHELL_PROMPT</span>
                <div className="w-2 h-2 rounded-full bg-matrix-green animate-pulse" />
              </div>
              <div className="space-y-3 font-mono text-xs text-gray-400">
                <p><span className="text-cyber-cyan">guest@sys:~$</span> cat about.md</p>
                <p className="text-white text-[11px] leading-relaxed">
                  Arfan Ahmed, full-stack engineer. Bridges Next.js and WordPress APIs for robust corporate automation.
                </p>
                <p><span className="text-cyber-cyan">guest@sys:~$</span> sys_status</p>
                <p className="text-matrix-green text-[11px]">
                  [✓] LINTING_SECURE // [✓] SEO_META_OK // [✓] R3F_RENDERER_ACTIVE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & METRICS BANNER */}
      <section className="z-10 relative">
        <div className="cyber-panel py-6 px-8 border border-white/5 bg-[#05050f]/80 backdrop-blur-md rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col justify-center space-y-1 p-2 md:p-0 md:pl-0">
              <span className="text-2xl font-cyber font-black text-white flex items-center justify-center md:justify-start gap-2">
                <ShieldCheck className="w-5 h-5 text-cyber-cyan" /> 4+ Months
              </span>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Corporate Exp. at Exprovia</span>
            </div>
            <div className="flex flex-col justify-center space-y-1 p-2 md:p-0 md:pl-8">
              <span className="text-2xl font-cyber font-black text-white flex items-center justify-center md:justify-start gap-2">
                <Layers className="w-5 h-5 text-neon-purple" /> 20+
              </span>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Delivered Projects</span>
            </div>
            <div className="flex flex-col justify-center space-y-1 p-2 md:p-0 md:pl-8">
              <span className="text-2xl font-cyber font-black text-white flex items-center justify-center md:justify-start gap-2">
                <Cpu className="w-5 h-5 text-matrix-green" /> 100%
              </span>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Type-Safe & Optimized Code</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE EXPERTISE SERVICES */}
      <section className="space-y-10 z-10 relative">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-neon-purple tracking-widest uppercase flex items-center gap-2">
            // SERVICE_SPECS
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            CORE EXPERTISE
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <div
              key={idx}
              className="cyber-panel p-6 border rounded-lg hover:border-cyber-cyan/40 hover:shadow-[0_0_15px_rgba(0,242,254,0.15)] bg-[#05050f]/80 backdrop-blur-md transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded w-fit group-hover:bg-cyber-cyan/10 transition-colors">
                  {svc.icon}
                </div>
                <h3 className="text-lg font-cyber font-bold text-white group-hover:text-cyber-cyan transition-colors">
                  {svc.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {svc.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-white/5">
                {svc.techs.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[9px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 text-gray-400 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE TECH STACK */}
      <section className="space-y-8 z-10 relative">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-matrix-green tracking-widest uppercase flex items-center gap-2">
            // TECH_INVENTORY
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            TECH MATRIX
          </p>
        </div>

        <div className="cyber-panel p-6 border-white/5 rounded-lg bg-[#05050f]/80 backdrop-blur-md relative overflow-hidden">
          <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                onMouseEnter={() => playHoverSound()}
                className="interactive p-3.5 bg-[#0a0a14] border border-white/5 hover:border-matrix-green/40 hover:shadow-[0_0_10px_rgba(0,255,135,0.1)] rounded-md transition-all duration-300 group flex items-center justify-between"
              >
                <div className="flex flex-col">
                  <span className="font-tech font-bold text-white text-sm tracking-wide group-hover:text-matrix-green transition-colors">
                    {tech.name}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                    {tech.level}
                  </span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-matrix-green transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS SHOWCASE */}
      <section className="space-y-10 z-10 relative">
        <div className="flex items-center justify-between gap-4">
          <div className="text-left space-y-2">
            <h2 className="text-xs font-mono text-cyber-cyan tracking-widest uppercase flex items-center gap-2">
              // ARCHIVE_FEATURED
            </h2>
            <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
              FEATURED PROJECTS
            </p>
          </div>

          <Link
            href="/projects"
            onClick={() => playClickSound()}
            className="text-xs font-mono text-cyber-cyan hover:underline flex items-center gap-1 uppercase tracking-wider"
          >
            VIEW_ALL <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <div
              key={idx}
              className="interactive cyber-panel p-5 border border-white/5 hover:border-cyber-cyan/40 hover:-translate-y-1.5 rounded-lg bg-[#05050f]/80 backdrop-blur-md transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2">
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 rounded uppercase text-cyber-cyan">
                    {project.category}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500">
                    ID: 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-base font-cyber font-black tracking-wide text-white group-hover:text-cyber-cyan transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs text-gray-400 font-sans leading-relaxed line-clamp-3">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 py-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-mono px-1.5 py-0.5 bg-white/5 border border-white/10 text-gray-300 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                {project.gitUrl ? (
                  <a
                    href={project.gitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="text-[10px] font-mono text-gray-400 hover:text-white flex items-center gap-1 uppercase"
                  >
                    <Github className="w-3.5 h-3.5" /> GITHUB_REPO
                  </a>
                ) : (
                  <span className="text-[10px] font-mono text-gray-600 uppercase">
                    PROPRIETARY
                  </span>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="text-[10px] font-mono text-matrix-green hover:underline flex items-center gap-1 uppercase"
                  >
                    LIVE_DEMO <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DEVELOPMENT WORKFLOW (MY PROCESS) */}
      <section className="space-y-10 z-10 relative">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-neon-purple tracking-widest uppercase flex items-center gap-2">
            // WORKFLOW_PIPELINES
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            DEVELOPMENT PROCESS
          </p>
        </div>

        {/* Step-by-Step wizard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Step buttons */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {workflowSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playClickSound();
                  setActiveStep(idx);
                }}
                className={`interactive p-4 border rounded text-left transition-all duration-300 flex items-center justify-between ${activeStep === idx
                  ? "border-cyber-cyan text-cyber-cyan bg-cyber-cyan/15 shadow-[0_0_12px_rgba(0,242,254,0.15)]"
                  : "border-white/5 text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-white/5 rounded">
                    {step.icon}
                  </div>
                  <span className="font-tech font-bold text-sm tracking-wide">
                    {step.title.split(". ")[1]}
                  </span>
                </div>
                <span className="text-[10px] font-mono opacity-50">0{idx + 1}</span>
              </button>
            ))}
          </div>

          {/* Active step display panel */}
          <div className="lg:col-span-8">
            <div className="cyber-panel p-6 border-white/5 rounded-lg bg-[#05050f]/80 backdrop-blur-md relative h-full flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-3 text-cyber-cyan">
                    {workflowSteps[activeStep].icon}
                    <span className="font-mono text-xs uppercase tracking-widest">
                      ACTIVE_PHASE_0{activeStep + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-cyber font-black tracking-wide text-white">
                    {workflowSteps[activeStep].title}
                  </h3>
                  <p className="text-sm text-gray-300 font-sans leading-relaxed max-w-xl">
                    {workflowSteps[activeStep].desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-6 pt-4 border-t border-white/5">
                workflow_pipeline_step_log // active_index: {activeStep}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS / PROFESSIONAL PHILOSOPHY */}
      <section className="space-y-10 z-10 relative">
        <div className="text-left space-y-2">
          <h2 className="text-xs font-mono text-matrix-green tracking-widest uppercase flex items-center gap-2">
            // PHILOSOPHY_INTEGRATION
          </h2>
          <p className="text-2xl md:text-3xl font-cyber font-extrabold tracking-wide text-white">
            ENGINEERING CREED
          </p>
        </div>

        <div className="cyber-panel p-8 border border-cyber-cyan/30 rounded-lg bg-[#05050f]/80 backdrop-blur-md relative overflow-hidden shadow-[0_0_20px_rgba(0,242,254,0.05)]">
          <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
            <Quote className="w-10 h-10 text-cyber-cyan opacity-40" />

            <div className="min-h-[120px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeQuote}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-base sm:text-lg text-gray-200 font-sans font-light leading-relaxed italic"
                >
                  &quot;{philosophyQuotes[activeQuote].text}&quot;
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="space-y-1">
              <AnimatePresence mode="wait">
                <motion.h4
                  key={activeQuote}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-cyber font-bold text-white tracking-wider"
                >
                  {philosophyQuotes[activeQuote].author}
                </motion.h4>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeQuote}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] font-mono text-matrix-green uppercase tracking-widest block"
                >
                  {philosophyQuotes[activeQuote].role}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Slider Navigation controls */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={handlePrevQuote}
                className="interactive p-2 rounded-full border border-white/10 hover:border-cyber-cyan text-gray-400 hover:text-white transition-colors"
                title="Previous Quote"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono text-gray-500">
                0{activeQuote + 1} / 0{philosophyQuotes.length}
              </span>
              <button
                onClick={handleNextQuote}
                className="interactive p-2 rounded-full border border-white/10 hover:border-cyber-cyan text-gray-400 hover:text-white transition-colors"
                title="Next Quote"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL-TO-ACTION (CTA) */}
      <section className="z-10 relative">
        <div className="cyber-panel p-8 border border-white/5 rounded-lg bg-gradient-to-r from-[#070714] to-[#0a0a20] relative overflow-hidden text-center space-y-6">
          {/* Subtle decoration lines */}
          <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/50 to-transparent" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-cyber font-black tracking-wide text-white uppercase">
              Ready to upgrade your tech stack?
            </h2>
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm max-w-md mx-auto">
              Let's build scalable digital solutions together. Establish a secure communication channel and transmit your project specifications.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => playClickSound()}
                className="interactive inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-cyber font-bold tracking-widest text-xs uppercase rounded neon-btn shadow-[0_0_15px_rgba(0,242,254,0.3)] hover:shadow-[0_0_25px_rgba(0,242,254,0.6)] transition-all duration-300"
              >
                <span>ESTABLISH_CONNECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
}
