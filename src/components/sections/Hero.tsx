"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Layers,
  Mail,
  ExternalLink,
  Bot,
  GitBranch,
  Cpu,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { motion } from "motion/react";

export function Hero() {
  const metricHighlights = [
    {
      title: "AgentFlow AI",
      category: "Generative AI",
      stat: "LangGraph + RAG",
      desc: "Stateful agent with SQLite persistence, FAISS semantic search, and LangSmith observability.",
      color: "emerald",
      border: "border-emerald-500/30 hover:border-emerald-400",
      bgGlow: "from-emerald-500/10 via-transparent to-transparent",
      badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    },
    {
      title: "YouTube Sentiment MLOps",
      category: "MLOps & CI/CD",
      stat: "86.7% Test Acc",
      desc: "Trained on 29.3K comments. Tracked with MLflow, versioned with DVC, deployed with Docker CI/CD.",
      color: "magenta",
      border: "border-pink-500/30 hover:border-pink-400",
      bgGlow: "from-pink-500/10 via-transparent to-transparent",
      badge: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    },
    {
      title: "Valuation & Recommender",
      category: "Applied ML & Cloud",
      stat: "0.969 R² Score",
      desc: "Scraped 99acres property listings, filtered IQR outliers, and deployed on Render & AWS EC2.",
      color: "cyan",
      border: "border-cyan-500/30 hover:border-cyan-400",
      bgGlow: "from-cyan-500/10 via-transparent to-transparent",
      badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#080C14] pt-14 pb-20 lg:pt-20 lg:pb-28">
      {/* Radiant Background Mesh Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute top-20 right-1/4 h-96 w-96 rounded-full bg-purple-600/15 blur-[140px]" />
        <div className="absolute -bottom-20 left-1/3 h-80 w-80 rounded-full bg-emerald-600/10 blur-[130px]" />
        <div className="dot-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300 shadow-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span>Open to AI / ML Engineering Roles &amp; Internships</span>
        </motion.div>

        {/* Hero Title & Bio */}
        <div className="mt-6 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
          >
            I build <span className="text-gradient-hero">machine learning</span> &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              agentic AI systems
            </span>{" "}
            that run in production.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300 font-sans"
          >
            I&apos;m <span className="font-semibold text-white">Saif Alam</span>, an AI &amp; Data Science student at{" "}
            <span className="text-blue-400">IES College of Technology, Bhopal</span> (CGPA 7.36). I focus on
            predictive modeling with Scikit-learn and LightGBM, stateful multi-agent workflows with LangGraph &amp; FAISS,
            and containerized FastAPI deployments with Docker and CI/CD.
          </motion.p>
        </div>

        {/* Focused Hero Action Bar (Explore Work, GitHub, LinkedIn, Contact Link) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          {/* Jump to Projects */}
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:shadow-indigo-500/40 hover:opacity-95 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          {/* GitHub Source Repositories */}
          <a
            href="https://github.com/saif7033"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/[0.12] hover:border-white/20 active:scale-95"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub Profile</span>
          </a>

          {/* LinkedIn Profile */}
          <a
            href="https://www.linkedin.com/in/saifalam7033/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/[0.12] hover:border-white/20 active:scale-95"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          {/* Scroll to Contact Section */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-95"
          >
            <Mail className="h-4 w-4 text-emerald-400" />
            <span>Get in Touch</span>
          </a>
        </motion.div>

        {/* Bento Stat Cards with Vibrant Neon Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {metricHighlights.map((item, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-2xl border ${item.border} bg-[#0D1424]/90 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 shadow-lg`}
            >
              {/* Subtle radiant background wash */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.bgGlow} opacity-30 group-hover:opacity-60 transition-opacity`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${item.badge}`}>
                    {item.category}
                  </span>
                  <Sparkles className="h-4 w-4 text-zinc-500 group-hover:text-white transition-colors" />
                </div>

                <div className="mt-3 font-display text-2xl font-bold tracking-tight text-white group-hover:scale-[1.02] transition-transform">
                  {item.stat}
                </div>

                <h2 className="mt-1 text-sm font-semibold text-zinc-200">
                  {item.title}
                </h2>

                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
