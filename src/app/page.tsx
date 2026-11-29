import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ProjectsDataFetcher } from "@/components/sections/ProjectsSection";
import { ProjectsLoadingSkeleton } from "@/components/sections/ProjectsLoadingSkeleton";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080C14] text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Sticky Translucent Header */}
      <Navbar />

      <main className="flex-1">
        {/* Radiant Hero Section */}
        <Hero />

        {/* Selected Work & Systems Showcase */}
        <section
          id="projects"
          className="relative border-b border-white/[0.08] bg-[#080C14] py-24 sm:py-28"
        >
          {/* Subtle ambient lighting */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
            <div className="absolute bottom-10 left-1/4 h-80 w-80 rounded-full bg-pink-600/10 blur-[140px]" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-2 font-semibold">
                01 / PRODUCTION SYSTEMS &amp; ROADMAPS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Featured Applied ML &amp; Agentic AI
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                Production applications covering stateful LangGraph agents with FAISS RAG, LightGBM NLP pipelines with automated Docker CI/CD, and real-estate valuation engines deployed on Render and AWS.
              </p>
            </div>

            {/* Suspense boundary with sleek skeleton fallback */}
            <Suspense fallback={<ProjectsLoadingSkeleton />}>
              <ProjectsDataFetcher />
            </Suspense>
          </div>
        </section>

        {/* Skills Bento Grid & Verified Certifications */}
        <SkillsBento />

        {/* Practical Experience & Academic Education */}
        <Experience />

        {/* Direct Recruiter & Interviewer Contact */}
        <Contact />
      </main>

      {/* Editorial Dark Footer */}
      <Footer />
    </div>
  );
}
