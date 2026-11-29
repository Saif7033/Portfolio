"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, TrendingUp, Clock, Sparkles, Bot, GitBranch, Cpu, Layers } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { motion } from "motion/react";
import type { Project } from "@/lib/db";

// Theme configuration mapping per project type
function getProjectTheme(slug: string, category: string, status?: string) {
  if (status === "in_progress" || status === "planned") {
    return {
      accentText: "text-amber-400",
      accentBg: "bg-amber-500/10",
      accentBorder: "border-amber-500/30",
      hoverBorder: "hover:border-amber-400/80",
      glowBg: "from-amber-500/10 via-transparent to-transparent",
      pillBg: "bg-amber-500/10 text-amber-300 border-amber-500/30",
      buttonBg: "text-amber-300 hover:text-amber-200",
      metricIcon: "text-amber-400",
      icon: Clock,
    };
  }

  if (slug.includes("agentflow") || category.toLowerCase().includes("generative")) {
    return {
      accentText: "text-emerald-400",
      accentBg: "bg-emerald-500/10",
      accentBorder: "border-emerald-500/30",
      hoverBorder: "hover:border-emerald-400/80",
      glowBg: "from-emerald-500/10 via-transparent to-transparent",
      pillBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
      buttonBg: "text-emerald-400 hover:text-emerald-300",
      metricIcon: "text-emerald-400",
      icon: Bot,
    };
  }

  if (slug.includes("youtube") || category.toLowerCase().includes("mlops")) {
    return {
      accentText: "text-pink-400",
      accentBg: "bg-pink-500/10",
      accentBorder: "border-pink-500/30",
      hoverBorder: "hover:border-pink-400/80",
      glowBg: "from-pink-500/10 via-transparent to-transparent",
      pillBg: "bg-pink-500/10 text-pink-300 border-pink-500/30",
      buttonBg: "text-pink-400 hover:text-pink-300",
      metricIcon: "text-pink-400",
      icon: GitBranch,
    };
  }

  // Real Estate / Applied ML
  return {
    accentText: "text-cyan-400",
    accentBg: "bg-cyan-500/10",
    accentBorder: "border-cyan-500/30",
    hoverBorder: "hover:border-cyan-400/80",
    glowBg: "from-cyan-500/10 via-transparent to-transparent",
    pillBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    buttonBg: "text-cyan-400 hover:text-cyan-300",
    metricIcon: "text-cyan-400",
    icon: Cpu,
  };
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const isUpcoming = project.status === "in_progress" || project.status === "planned";
  const theme = getProjectTheme(project.slug, project.category, project.status);
  const ProjectIcon = theme.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      className={`group relative flex flex-col justify-between rounded-2xl border ${theme.accentBorder} ${theme.hoverBorder} bg-[#0D1526]/85 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 shadow-xl`}
    >
      {/* Background radial gradient glow */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${theme.glowBg} opacity-30 group-hover:opacity-75 transition-opacity duration-300`}
      />

      <div className="relative">
        {/* Top Bar: Category Pill & Status Badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider uppercase ${theme.pillBg}`}>
              <ProjectIcon className="h-3 w-3" />
              <span>{project.category || "Applied ML"}</span>
            </span>
          </div>

          {isUpcoming ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
              <Clock className="h-3 w-3" />
              <span>{project.status === "in_progress" ? "In Development" : "Roadmap RFC"}</span>
              {project.target_date && <span>· {project.target_date}</span>}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Production Ready</span>
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-white">
          <Link href={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>

        {/* Tagline */}
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
          {project.tagline}
        </p>

        {/* Highlighted Performance Metric Banner */}
        {project.metrics && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs text-zinc-200">
            <TrendingUp className={`h-4 w-4 shrink-0 ${theme.metricIcon}`} />
            <span className="truncate font-medium">{project.metrics}</span>
          </div>
        )}

        {/* Architecture preview for upcoming */}
        {isUpcoming && project.architecture_preview && (
          <div className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 font-mono text-xs text-amber-200/90 leading-relaxed">
            <span className="block text-[10px] uppercase font-semibold text-amber-400 mb-0.5">
              Architecture Preview
            </span>
            {project.architecture_preview}
          </div>
        )}

        {/* Tech Stack Badges */}
        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 font-mono text-[11px] font-medium text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold font-mono transition-transform group-hover:translate-x-0.5 ${theme.buttonBg}`}
        >
          <span>{isUpcoming ? "Explore System Design" : "Read Architectural Case Study"}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-zinc-400 transition hover:bg-white/[0.1] hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-zinc-400 transition hover:bg-white/[0.1] hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
