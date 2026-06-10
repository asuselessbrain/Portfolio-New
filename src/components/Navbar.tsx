"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Terminal, Cpu } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HUB", href: "/" },
    { name: "BLUEPRINT", href: "/about" },
    { name: "ARCHIVE", href: "/projects" },
    { name: "SECURE_UPLINK", href: "/contact" },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#05050a]/80 backdrop-blur-md border-b border-cyber-cyan/20 py-3 shadow-[0_4px_30px_rgba(0,242,254,0.1)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          onClick={handleNavClick}
          className="flex items-center space-x-2 font-cyber font-bold tracking-widest text-lg md:text-xl group"
        >
          <Cpu className="w-5 h-5 text-cyber-cyan group-hover:rotate-90 transition-transform duration-500" />
          <span className="text-foreground group-hover:text-cyber-cyan transition-colors">
            ARFAN<span className="text-neon-purple font-light">.AHMED</span>
          </span>
          <span className="hidden sm:inline-block text-[10px] bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan px-1.5 py-0.5 rounded font-mono">
            V1.0.3
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className={`font-mono text-sm tracking-widest relative py-1 transition-colors ${
                  isActive ? "text-cyber-cyan font-bold" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyber-cyan shadow-[0_0_8px_rgba(0,242,254,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>


        {/* Mobile Nav Button */}
        <div className="flex items-center space-x-3 md:hidden">
          <button
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className="p-1.5 text-gray-300 hover:text-white rounded"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] bg-[#05050a]/95 backdrop-blur-lg z-40 border-t border-white/5 flex flex-col p-6 animate-fade-in md:hidden">
          <nav className="flex flex-col space-y-6 mt-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`font-mono text-base tracking-widest border-b border-white/5 pb-3 transition-colors ${
                    isActive ? "text-cyber-cyan font-bold" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="text-[10px] text-cyber-cyan/50 mr-2 font-mono">
                    {`// 0${navLinks.indexOf(link) + 1}`}
                  </span>
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col space-y-4 pt-6 border-t border-white/5">
            <div className="w-full py-3 flex items-center justify-between px-4 rounded font-mono text-sm border text-gray-400">
              <span>3D FX ENGINE</span>
              <span>OPERATIONAL</span>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5" /> SECURE_PROTOCOL
              </span>
              <span>AES-256</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
