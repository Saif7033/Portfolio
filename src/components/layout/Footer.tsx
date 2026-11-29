"use client";

import Link from "next/link";
import { ArrowUp, Sparkles, Heart } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#070A12] py-10 transition-colors">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">Saif Alam</span>
            <span className="text-zinc-600">·</span>
            <span className="font-mono text-xs text-emerald-400">
              AI &amp; Data Science Engineer
            </span>
          </div>
          <p className="font-mono text-xs text-zinc-400">
            © {currentYear} Saif Alam. Designed with vibrant glassmorphic architecture.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400 font-medium">
          <a
            href="https://github.com/saif7033"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/saifalam7033/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#projects"
            className="hover:text-white transition-colors"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="hover:text-white transition-colors"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="hover:text-white transition-colors"
          >
            Contact
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-zinc-300 hover:bg-white/[0.1] hover:text-white transition"
          >
            Top <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
