"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playClickSound } from "@/utils/audio";
import ProjectCard, { Project } from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import { Globe } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "proj_01",
      image: "/images/projects/proj_01.svg",
      title: "Exprovia Corporate Hub",
      category: "wordpress",
      tags: ["WordPress", "PHP", "Tailwind CSS", "REST API", "JS"],
      desc: "An enterprise-level corporate web application utilizing custom themes and bespoke plugins to orchestrate real-time inventory management across legacy ERP systems.",
      demoUrl: "https://exprovia.de",
      gitUrl: "",
      archDetails: {
        frontend: "Bespoke custom WordPress theme built using PHP, Tailwind CSS, and vanilla JS web components.",
        backend: "Custom plugins handling sync pipelines via WordPress REST APIs and cron engines.",
        database: "MySQL core engine featuring customized indices and high-speed search lookup tables.",
        detailsList: [
          "Optimized Core Web Vitals to score 98% on Mobile PageSpeed.",
          "Secured endpoints using strict JWT authentications and nonce checking.",
          "Custom WooCommerce extensions built for specialized corporate clients.",
          "Integrated automated backups and self-healing error logging systems."
        ]
      }
    },
    {
      id: "proj_02",
      image: "/images/projects/proj_02.svg",
      title: "Cyberpunk Terminal Portfolio",
      category: "frontend",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
      desc: "A hyper-interactive, premium 3D developer portfolio designed with Web Audio API synthesis, custom cursor events, and a functional mock terminal environment.",
      demoUrl: "https://arfan.dev",
      gitUrl: "https://github.com",
      archDetails: {
        frontend: "Next.js App Router, TypeScript, React Three Fiber, Framer Motion, and Tailwind CSS.",
        backend: "Dynamic Next.js server components running high-speed server side builds.",
        database: "LocalStorage cache layers persisting audio volumes and 3D visual toggle parameters.",
        detailsList: [
          "Zero layout shifts achieved through precise container aspect sizing.",
          "Custom synthesised Web Audio sweeps avoiding large mp3 network request loads.",
          "Dynamic metadata API injection ensuring 100% compliant SEO structure.",
          "Perfect accessibility ratios matching AAA web compliance standards."
        ]
      }
    },
    {
      id: "proj_03",
      image: "/images/projects/proj_03.svg",
      title: "Headless E-Commerce Matrix",
      category: "fullstack",
      tags: ["Next.js", "WooCommerce", "GraphQL", "Tailwind CSS", "Prisma"],
      desc: "A decoupled full-stack digital storefront syncing dynamic WordPress WooCommerce products into a blazing fast Next.js static layout via Apollo GraphQL.",
      demoUrl: "https://demo-shop.arfan.dev",
      gitUrl: "https://github.com",
      archDetails: {
        frontend: "Next.js static site regeneration (ISR) fetching endpoints every 60 seconds.",
        backend: "Apollo GraphQL gateway mapping WordPress WPGraphQL payloads.",
        database: "PostgreSQL caching order pipelines, synchronizing with WooCommerce API core.",
        detailsList: [
          "ISR pipelines yielding 150ms server responses globally.",
          "Fully automated custom cart state managed using local persistent storage.",
          "Stripe Webhook microservices securing checkout routes.",
          "Bespoke schema structures handling digital product downloads secure links."
        ]
      }
    },
    {
      id: "proj_04",
      image: "/images/projects/proj_04.svg",
      title: "Real-time CRM Sync Middleware",
      category: "fullstack",
      tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Prisma", "PostgreSQL"],
      desc: "A high-performance secure microservice syncing incoming WordPress lead generation forms to enterprise CRM APIs in real-time with automatic failure retry logs.",
      demoUrl: "",
      gitUrl: "https://github.com",
      archDetails: {
        frontend: "Admin reporting dashboard built in React displaying latency curves.",
        backend: "Node.js cluster with Express APIs handling rate limiters and payload validations.",
        database: "MongoDB storing event telemetry logs, PostgreSQL caching CRM mapping indexes.",
        detailsList: [
          "Processes 5,000+ hook payloads daily with zero dropouts.",
          "Automated fallback routes executing retry loops if target API crashes.",
          "AES-256 field level encryptions protecting candidate PII details.",
          "Dockerized deployment pipelines deployed across AWS clusters."
        ]
      }
    },
    {
      id: "proj_05",
      image: "/images/projects/proj_05.svg",
      title: "Cyber Canvas Design Engine",
      category: "frontend",
      tags: ["React", "TypeScript", "Tailwind CSS", "Redux", "Canvas API"],
      desc: "A rich drawing vector canvas web app enabling users to sketch custom architectural diagrams and export them directly to standard formats.",
      demoUrl: "https://canvas.arfan.dev",
      gitUrl: "https://github.com",
      archDetails: {
        frontend: "React, TypeScript, Redux Toolkit, and pure Canvas 2D render loops.",
        backend: "Serverless Vercel endpoints handling metadata conversion pipelines.",
        database: "Supabase storage storing sketch raw JSON arrays and PNG mockups.",
        detailsList: [
          "Optimized canvas render calls to retain smooth 60fps on retina displays.",
          "Infinite canvas offset pan & zoom math libraries.",
          "Custom JSON import / export structures with schemas validation checks.",
          "Integrated collaborative multiplayer sessions using WebSockets."
        ]
      }
    },
    {
      id: "proj_06",
      image: "/images/projects/proj_06.svg",
      title: "Secure WP Auth Plugin",
      category: "wordpress",
      tags: ["WordPress", "PHP", "WordPress APIs", "Security", "REST API"],
      desc: "A security WordPress plugin enforcing custom two-factor OTP validations, hardware security key support, and advanced login request telemetry.",
      demoUrl: "",
      gitUrl: "https://github.com",
      archDetails: {
        frontend: "React-based admin settings dashboards compiled into WP plugins panels.",
        backend: "PHP core leveraging WordPress login hooks, salt hashes, and OTP checks.",
        database: "Bespoke database tables registering login attempts and blacklisted IPs.",
        detailsList: [
          "Blockades 99.9% of automated brute-force credential stuffing loops.",
          "Integrated Google Authenticator / Twilio SMS OTP gateways.",
          "Detailed diagnostics reports showing maps of login attempts.",
          "Fully documented code complying with WordPress VIP standards."
        ]
      }
    }
  ];

  const categories = [
    { label: "All", value: "all" },
    { label: "Full-Stack", value: "fullstack" },
    { label: "Frontend", value: "frontend" },
    { label: "WordPress", value: "wordpress" }
  ];

  const handleFilterChange = (cat: string) => {
    playClickSound();
    setFilter(cat);
  };

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter((p) => p.category === filter);

  return (
    <article className="space-y-12">
      {/* Page Title Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 bg-matrix-green/10 border border-matrix-green/30 text-matrix-green px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse" />
          <span>CYBER_ARCHIVE: OPERATIONAL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-cyber font-black tracking-wide text-white">
          THE ARCHIVE
        </h1>
        <p className="text-gray-400 font-sans font-light text-sm sm:text-base max-w-xl">
          Explore production-grade solutions. Filter files below to inspect custom WordPress themes, microservice integrations, and rich frontend architectures.
        </p>
      </section>

      {/* Filter Menu Bar */}
      <section className="flex flex-wrap gap-2 md:gap-3 border-b border-white/5 pb-6">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleFilterChange(cat.value)}
            className={`interactive px-4 py-2 text-xs font-mono tracking-widest rounded border transition-all duration-300 uppercase ${
              filter === cat.value
                ? "border-matrix-green text-matrix-green bg-matrix-green/10 shadow-[0_0_12px_rgba(0,255,135,0.2)]"
                : "border-white/5 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/5"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </section>

      {/* Projects Display Grid */}
      <section>
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Empty States */}
      {filteredProjects.length === 0 && (
        <section className="text-center py-20 border border-dashed border-white/10 rounded-lg">
          <Globe className="w-12 h-12 text-gray-600 mx-auto mb-4 animate-bounce" />
          <p className="font-mono text-sm text-gray-500">NO_COMPLIANT_FILES_FOUND_IN_SECTOR</p>
        </section>
      )}

      {/* Project details animated modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </article>
  );
}
