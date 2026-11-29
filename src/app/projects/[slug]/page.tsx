import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  TrendingUp,
  Clock,
  Sparkles,
  Bot,
  GitBranch,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { getProjectBySlug, getProjectFeedback, type Project } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FeedbackSection } from "@/components/sections/FeedbackSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await getProjectBySlug(slug);
    if (!project) return { title: "Project Not Found | Saif Alam" };
    return {
      title: `${project.title} — Case Study | Saif Alam`,
      description: project.tagline,
    };
  } catch {
    return { title: "Project Case Study | Saif Alam" };
  }
}

function CaseStudySkeleton() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
      <div className="h-4 w-32 rounded bg-white/10" />
      <div className="mt-8 h-8 w-2/3 rounded bg-white/10" />
      <div className="mt-3 h-5 w-5/6 rounded bg-white/5" />
      <div className="mt-6 h-12 w-full rounded-lg bg-white/5" />
      <div className="mt-8 h-64 w-full rounded-xl bg-white/5" />
    </div>
  );
}

// Markdown parser helper for editorial case studies
function RenderMarkdown({ content }: { content: string }) {
  if (!content) return null;

  const normalized = content.replace(/\\n/g, "\n");
  const blocks = normalized.split(/\n\n+/);

  return (
    <div className="space-y-6 text-zinc-300 leading-relaxed font-sans">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h4
              key={idx}
              className="mt-6 text-base font-bold text-white sm:text-lg"
            >
              {trimmed.replace("### ", "")}
            </h4>
          );
        }

        if (trimmed.startsWith("## ")) {
          const lines = trimmed.split("\n");
          const heading = lines[0].replace("## ", "");
          const body = lines.slice(1).join("\n").trim();

          return (
            <div key={idx} className="mt-8 border-b border-white/[0.08] pb-4 first:mt-0">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {heading}
              </h3>
              {body && (
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {body}
                </p>
              )}
            </div>
          );
        }

        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const items = trimmed.split("\n");
          return (
            <ul key={idx} className="space-y-2.5 pl-2">
              {items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item.replace(/^[-*]\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-xs sm:text-sm leading-relaxed text-zinc-300">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, feedback] = await Promise.all([
    getProjectBySlug(slug),
    getProjectFeedback(slug),
  ]);

  if (!project) {
    notFound();
  }

  const isUpcoming = project.status === "in_progress" || project.status === "planned";

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Navigation Breadcrumb */}
      <Link
        href="/#projects"
        className="group inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        <span>Back to all projects</span>
      </Link>

      {/* Hero Meta Header */}
      <header className="mt-6 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {project.category}
          </span>
          <span className="text-zinc-600">·</span>
          {isUpcoming ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-amber-300">
              <Clock className="h-3 w-3" />
              <span>{project.status === "in_progress" ? "In Active Development" : "Roadmap & Planned"}</span>
              {project.target_date && <span>({project.target_date})</span>}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
              Verified Case Study
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {project.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
          {project.tagline}
        </p>

        {/* Highlighted Metric Callout */}
        {project.metrics && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0E1626]/80 p-4 shadow-xl backdrop-blur-xl font-mono text-xs text-white">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Key Performance &amp; Evaluation Metric
              </div>
              <div className="mt-0.5 font-semibold text-white">
                {project.metrics}
              </div>
            </div>
          </div>
        )}

        {/* Tech Stack Pills & Action CTAs */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tech_stack?.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-white/[0.12]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub Source</span>
              </a>
            )}

            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-90"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Prominent Live Demo Callout Banner */}
      {project.live_url && (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-cyan-500/10 p-5 sm:p-6 backdrop-blur-xl">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <span>Verified Live Production Deployment</span>
            </div>
            <h3 className="mt-1 text-base sm:text-lg font-bold text-white">
              Launch and test this application live
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-mono">
              Direct link: <span className="text-emerald-300 font-semibold">{project.live_url}</span>
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:opacity-95 hover:shadow-emerald-500/40 active:scale-95"
            >
              <span>Launch Live App</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}

      {/* Main Body: Architectural Case Study Content */}
      <section className="mt-8 rounded-2xl border border-white/10 bg-[#0D1526]/80 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        <RenderMarkdown content={project.summary_markdown} />
      </section>

      {/* Interviewer & Peer Public Feedback Thread */}
      <FeedbackSection
        projectSlug={project.slug}
        projectTitle={project.title}
        initialFeedback={feedback}
      />

      {/* Navigation Footer Card */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0E1626]/80 p-6 sm:flex-row backdrop-blur-xl">
        <div>
          <div className="text-sm font-semibold text-white">
            Have questions about this architecture or want to discuss improvements?
          </div>
          <div className="text-xs text-zinc-400 mt-0.5">
            Feel free to connect directly via email or phone.
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-90"
          >
            Contact Saif
          </Link>
          <Link
            href="/#projects"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08]"
          >
            All Projects
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#080C14] text-white">
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<CaseStudySkeleton />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
