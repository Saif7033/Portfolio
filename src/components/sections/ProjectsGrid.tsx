"use client";

import { useState } from "react";
import { FolderOpen, Layers, CheckCircle2, Clock } from "lucide-react";
import type { Project } from "@/lib/db";
import { ProjectCard } from "./ProjectCard";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | "completed" | "upcoming">("all");

  if (!projects || projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0E1626]/40 p-12 text-center backdrop-blur-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.06] text-zinc-400">
          <FolderOpen className="h-6 w-6" />
        </div>
        <h4 className="mt-4 text-sm font-semibold text-white">
          No projects found
        </h4>
        <p className="mt-1 text-xs text-zinc-400 max-w-sm">
          Featured data science and machine learning projects are currently being synchronized.
        </p>
      </div>
    );
  }

  const completedProjects = projects.filter(
    (p) => !p.status || p.status === "completed"
  );
  const upcomingProjects = projects.filter(
    (p) => p.status === "in_progress" || p.status === "planned"
  );

  const displayedProjects =
    filter === "completed"
      ? completedProjects
      : filter === "upcoming"
      ? upcomingProjects
      : projects;

  return (
    <div>
      {/* Category Filter Tabs with Radiant Neon Highlights */}
      <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
            filter === "all"
              ? "bg-white text-zinc-950 shadow-md shadow-white/10"
              : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>All Projects ({projects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter("completed")}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
            filter === "completed"
              ? "border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 shadow-md shadow-emerald-500/10"
              : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>Production Systems ({completedProjects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter("upcoming")}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
            filter === "upcoming"
              ? "border border-amber-500/40 bg-amber-500/20 text-amber-300 shadow-md shadow-amber-500/10"
              : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
          }`}
        >
          <Clock className="h-3.5 w-3.5 text-amber-400" />
          <span>Upcoming &amp; Active Development ({upcomingProjects.length})</span>
        </button>
      </div>

      {/* Grid of Project Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {displayedProjects.map((project, idx) => (
          <ProjectCard key={project.id ?? project.slug} project={project} index={idx} />
        ))}
      </div>
    </div>
  );
}
