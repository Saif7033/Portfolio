"use client";

import { Briefcase, Calendar, CheckCircle2, Award, GraduationCap, ChevronRight, Sparkles, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export function Experience() {
  const experiences = [
    {
      role: "Machine Learning Intern",
      company: "InAmigos Foundation",
      period: "12 Oct 2026 – 25 Oct 2026 · Remote",
      type: "Internship & Applied Training",
      badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      certificateUrl: "https://drive.google.com/file/d/1enMwKkcV0jGPtH2IxTQtj8mBHb--YQPU/view?usp=sharing",
      description:
        "Explored Artificial Intelligence and Machine Learning concepts through hands-on practical engineering tasks.",
      achievements: [
        "Built and evaluated a Cat vs Dog computer vision image classification model using Google Teachable Machine.",
        "Explored end-to-end data pipelines, transfer learning concepts, and real-world deployment considerations for applied AI.",
        "Participated in technical discussions on model bias, performance metrics, and machine learning scalability.",
      ],
      skills: ["Computer Vision", "Machine Learning", "Image Classification", "Model Evaluation"],
    },
    {
      role: "B.Tech in Artificial Intelligence & Data Science",
      company: "IES College of Technology, Bhopal",
      period: "Aug 2023 – May 2027 · CGPA: 7.36",
      type: "Formal Degree Education",
      badgeColor: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      description:
        "Comprehensive undergraduate program covering algorithmic foundations, statistical mathematics, and production computing systems.",
      achievements: [
        "Rigorous coursework in Data Structures & Algorithms, Applied Statistics, Database Systems, Machine Learning, and Data Analysis.",
        "Built multi-agent generative AI systems, RAG workflows with LangGraph & FAISS, and sentiment analysis pipelines.",
        "Maintained strong academic standing with 7.36 CGPA while leading technical projects.",
      ],
      skills: ["Data Structures", "Statistics", "Machine Learning", "Database Systems", "Python", "SQL"],
    },
    {
      role: "Elite Certification: Soft Skills & Professional Personality",
      company: "IIT Kanpur (8 Weeks Course)",
      period: "Feb – Apr 2025 · Verified Certificate",
      type: "Professional Certification",
      badgeColor: "border-amber-500/30 bg-amber-500/10 text-amber-300",
      certificateUrl: "https://drive.google.com/file/d/1prUoA807jTBVgM388qBiJkYgpszfJVR3/view",
      description:
        "Prestigious 8-week program on executive communication, cross-functional engineering collaboration, and technical leadership.",
      achievements: [
        "Awarded Elite Certificate by IIT Kanpur with a 65% final examination score.",
        "Trained in high-stakes technical presentations, conflict resolution, and leadership dynamics.",
      ],
      skills: ["Technical Communication", "Cross-Functional Collaboration", "Leadership", "Presentation"],
    },
    {
      role: "Data Visualization Virtual Experience",
      company: "Tata Group (Forage)",
      period: "Dec 2025 – Apr 2026 · Virtual Simulation",
      type: "Enterprise Simulation",
      badgeColor: "border-purple-500/30 bg-purple-500/10 text-purple-300",
      certificateUrl: "https://drive.google.com/file/d/1km1H6LmGaDg-0zwcCn6v0-UifJP5yigU/view?usp=sharing",
      description:
        "Simulated enterprise consulting engagements analyzing large-scale retail datasets for executive stakeholders.",
      achievements: [
        "Created executive dashboards and visual narratives translating complex metrics into actionable commercial strategy.",
        "Engineered visual reports addressing operational bottlenecks and seasonal revenue variations.",
      ],
      skills: ["Data Visualization", "Tableau", "EDA", "Executive Communication", "Business Analytics"],
    },
  ];

  return (
    <section id="experience" className="relative border-b border-white/[0.08] bg-[#080C14] py-24 sm:py-28">
      {/* Radiant ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-2 font-semibold">
            03 / EXPERIENCE &amp; EDUCATION
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Practical Track Record &amp; Academics
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
            Real-world applied machine learning internships, formal university education, and specialized elite credentials from top Indian institutions.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="mt-14 space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: "easeOut" }}
              className="rounded-2xl border border-white/10 bg-[#0E1626]/80 p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-white/20 hover:bg-[#121B2F]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${exp.badgeColor}`}>
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-semibold text-blue-400 mt-0.5">
                    {exp.company}
                  </div>
                </div>

                {exp.certificateUrl && (
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300 transition-all hover:bg-white/[0.1] hover:text-white"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-zinc-300">
                {exp.description}
              </p>

              {/* Achievements */}
              <ul className="mt-4 space-y-2">
                {exp.achievements.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
