"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Command, X, ArrowUpRight, FolderGit2, Briefcase, Mail, Cpu, Sparkles, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { label: "Projects", href: "#projects" },
    { label: "Skills Bento", href: "#skills" },
    { label: "Experience & Certs", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  const quickActions = [
    { label: "AgentFlow – Conversational AI & LangGraph", category: "Featured Project", href: "#projects", icon: Sparkles },
    { label: "YouTube Sentiment & MLOps Pipeline", category: "Featured Project", href: "#projects", icon: FolderGit2 },
    { label: "Real Estate Valuation & Recommender Engine", category: "Featured Project", href: "#projects", icon: Cpu },
    { label: "Skills Bento (GenAI, MLOps, ML)", category: "Architecture", href: "#skills", icon: Cpu },
    { label: "Education & Certifications", category: "Experience", href: "#experience", icon: Briefcase },
    { label: "Contact Form & Inquiry", category: "Contact", href: "#contact", icon: Mail },
    { label: "GitHub: saif7033", category: "External", href: "https://github.com/saif7033", icon: GithubIcon, external: true },
    { label: "LinkedIn Profile", category: "External", href: "https://www.linkedin.com/in/saifalam7033/", icon: LinkedinIcon, external: true },
  ];

  const filteredActions = quickActions.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#080C14]/80 backdrop-blur-xl transition-all">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand + Status Dot */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-medium text-white transition-opacity hover:opacity-85"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-sm font-bold tracking-tight text-white">
              Saif Alam
            </span>
            <span className="hidden sm:inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
              AI & Data Science
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-400 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Quick Search Pill & WhatsApp Action */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-zinc-400 shadow-xs transition hover:border-white/20 hover:text-white"
              aria-label="Quick search and command palette"
            >
              <Search className="h-3.5 w-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="inline-flex items-center gap-0.5 rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-300">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </kbd>
            </button>

            <a
              href="mailto:saifalam74070@gmail.com"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:opacity-90"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPaletteOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#0F172A] p-3 shadow-2xl z-10"
            >
              <div className="flex items-center gap-2 border-b border-white/10 px-3 pb-3">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Jump to projects, skills, contact..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none font-sans"
                />
                <button
                  onClick={() => setPaletteOpen(false)}
                  className="rounded p-1 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-2 max-h-72 overflow-y-auto space-y-1">
                {filteredActions.length === 0 ? (
                  <div className="py-6 text-center text-xs text-zinc-500 font-mono">
                    No results found for &quot;{query}&quot;
                  </div>
                ) : (
                  filteredActions.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={idx}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => setPaletteOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-blue-400 group-hover:text-blue-300" />
                          <span>{item.label}</span>
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </a>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
