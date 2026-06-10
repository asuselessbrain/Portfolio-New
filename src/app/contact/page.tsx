"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send, ShieldCheck, Terminal, AlertCircle } from "lucide-react";
import { playClickSound, playSuccessSound, playGlitchSound } from "@/utils/audio";
import TerminalWidget from "@/components/TerminalWidget";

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

interface FormFields {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormFields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Real-time simple validation feedback
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

    // Verify fields
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) tempErrors.name = "Candidate name required.";
    if (!form.email.trim()) {
      tempErrors.email = "Uplink email required.";
    } else if (!validateEmail(form.email)) {
      tempErrors.email = "Invalid email protocol format.";
    }
    if (!form.message.trim()) tempErrors.message = "Secure message payload required.";

    if (Object.keys(tempErrors).length > 0) {
      playGlitchSound();
      setErrors(tempErrors);
      return;
    }

    setStatus("submitting");

    // Mock API transmission latency
    setTimeout(() => {
      playSuccessSound();
      setStatus("success");
      setForm({ name: "", email: "", message: "" });

      // Return to idle state after 5s
      setTimeout(() => setStatus("idle"), 5000);
    }, 2000);
  };

  return (
    <article className="space-y-12">
      {/* Page Title Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          <span>UPLINK_STATUS: STANDBY</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-cyber font-black tracking-wide text-white">
          SECURE UPLINK
        </h1>
        <p className="text-gray-400 font-sans font-light text-sm sm:text-base max-w-xl">
          Establish a secure connection. Transmit your message coordinates via the encrypted form on the left, or query the local system database using the shell terminal on the right.
        </p>
      </section>

      {/* Main split grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Side: Contact Form */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="cyber-panel p-6 border-white/5 rounded-lg bg-[#05050f]/80 backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <Send className="w-4 h-4 text-cyber-cyan" />
                <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">
                  TRANSMISSION_FORM // SEC_PORT_443
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            </div>

            {status === "success" ? (
              <div className="py-8 text-center space-y-4 animate-fade-in font-mono">
                <ShieldCheck className="w-16 h-16 text-matrix-green mx-auto animate-bounce" />
                <h3 className="text-lg font-cyber font-bold text-white uppercase tracking-wider">
                  TRANSMISSION COMPLETE
                </h3>
                <p className="text-xs text-matrix-green bg-matrix-green/10 border border-matrix-green/30 p-3 rounded">
                  MESSAGE_DEPOSITED_OK // Latency: 142ms // Encryption: SSL_RSA_SHA256
                </p>
                <p className="text-xs text-gray-500 max-w-sm mx-auto font-sans leading-relaxed">
                  Thank you. Your message has bypassed firewall checkpoints and landed in Arfan Ahmed's core inbox. A response sweep will occur within 24 standard cycles.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {/* Name */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    Candidate Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    disabled={status === "submitting"}
                    className={`w-full bg-[#0a0a14] border px-4 py-2.5 rounded text-xs text-white outline-none font-sans transition-all duration-300 ${errors.name
                      ? "border-red-500/50 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                      : form.name.trim()
                        ? "border-matrix-green/50 focus:border-matrix-green shadow-[0_0_10px_rgba(0,255,135,0.1)]"
                        : "border-white/10 focus:border-cyber-cyan shadow-[0_0_10px_rgba(0,242,254,0.05)]"
                      }`}
                    placeholder="Enter full name"
                  />
                  {errors.name && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    Uplink Email Address
                  </label>
                  <input
                    type="text"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    disabled={status === "submitting"}
                    className={`w-full bg-[#0a0a14] border px-4 py-2.5 rounded text-xs text-white outline-none font-mono transition-all duration-300 ${errors.email
                      ? "border-red-500/50 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                      : validateEmail(form.email)
                        ? "border-matrix-green/50 focus:border-matrix-green shadow-[0_0_10px_rgba(0,255,135,0.1)]"
                        : "border-white/10 focus:border-cyber-cyan shadow-[0_0_10px_rgba(0,242,254,0.05)]"
                      }`}
                    placeholder="name@domain.com"
                  />
                  {errors.email && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    Payload Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleInputChange}
                    disabled={status === "submitting"}
                    rows={6}
                    className={`w-full bg-[#0a0a14] border px-4 py-2.5 rounded text-xs text-white outline-none font-sans resize-none transition-all duration-300 ${errors.message
                      ? "border-red-500/50 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                      : form.message.trim()
                        ? "border-matrix-green/50 focus:border-matrix-green shadow-[0_0_10px_rgba(0,255,135,0.1)]"
                        : "border-white/10 focus:border-cyber-cyan shadow-[0_0_10px_rgba(0,242,254,0.05)]"
                      }`}
                    placeholder="Transmit requirements details..."
                  />
                  {errors.message && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="interactive w-full py-3.5 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-cyber font-bold tracking-widest text-xs uppercase rounded transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,254,0.5)] flex items-center justify-center gap-2"
                >
                  {status === "submitting" ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>TRANSMITTING_PAYLOAD...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>TRANSMIT_SECURE_UPLINK</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Side: Terminal Widget & Social Buttons */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">

          {/* Terminal Widget */}
          <TerminalWidget />

          {/* Social Links Panel */}
          <div className="cyber-panel p-6 border-white/5 rounded-lg bg-[#05050f]/80 backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

            <h3 className="text-xs font-mono text-neon-purple tracking-widest uppercase mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> DIRECT_COMMUNICATIONS
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {/* Email */}
              <a
                href="mailto:contact@arfan.dev"
                onClick={() => playClickSound()}
                className="interactive flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded hover:border-cyber-cyan/40 hover:bg-cyber-cyan/5 transition-all group"
              >
                <div className="p-2 bg-[#05050a] border border-white/10 rounded group-hover:border-cyber-cyan transition-colors">
                  <Mail className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div className="font-mono text-left">
                  <span className="text-[9px] text-gray-500 uppercase block">EMAIL_UPLINK</span>
                  <span className="text-[10px] text-gray-300 group-hover:text-white transition-colors">
                    contact@arfan.dev
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="interactive flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded hover:border-cyber-cyan/40 hover:bg-cyber-cyan/5 transition-all group"
              >
                <div className="p-2 bg-[#05050a] border border-white/10 rounded group-hover:border-cyber-cyan transition-colors">
                  <Linkedin className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div className="font-mono text-left">
                  <span className="text-[9px] text-gray-500 uppercase block">LINKEDIN</span>
                  <span className="text-[10px] text-gray-300 group-hover:text-white transition-colors">
                    linkedin.com/in/arfan
                  </span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="interactive flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded hover:border-cyber-cyan/40 hover:bg-cyber-cyan/5 transition-all group"
              >
                <div className="p-2 bg-[#05050a] border border-white/10 rounded group-hover:border-cyber-cyan transition-colors">
                  <Github className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div className="font-mono text-left">
                  <span className="text-[9px] text-gray-500 uppercase block">GITHUB_PORT</span>
                  <span className="text-[10px] text-gray-300 group-hover:text-white transition-colors">
                    github.com/arfan-ahmed
                  </span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="interactive flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded hover:border-cyber-cyan/40 hover:bg-cyber-cyan/5 transition-all group"
              >
                <div className="p-2 bg-[#05050a] border border-white/10 rounded group-hover:border-cyber-cyan transition-colors">
                  <MessageSquare className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div className="font-mono text-left">
                  <span className="text-[9px] text-gray-500 uppercase block">WHATSAPP</span>
                  <span className="text-[10px] text-gray-300 group-hover:text-white transition-colors">
                    +880 1700-000000
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

      </section>
    </article>
  );
}
