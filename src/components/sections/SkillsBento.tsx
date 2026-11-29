"use client";

import { motion } from "motion/react";
import {
  Sparkles,
  Cpu,
  Layers,
  Database,
  Terminal,
  Award,
  GraduationCap,
  ExternalLink,
  Code2,
  GitBranch,
  BarChart3,
  Bot,
} from "lucide-react";

export function SkillsBento() {
  const skillClusters = [
    {
      title: "Generative AI & Agentic Systems",
      icon: Bot,
      color: "emerald",
      badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      border: "border-emerald-500/30 hover:border-emerald-400",
      description: "Autonomous agents, state machines, semantic vector retrieval & LLM orchestration.",
      skills: [
        "LangChain",
        "LangGraph",
        "RAG Architecture",
        "Tool Calling",
        "AI Agents",
        "HuggingFace",
        "FAISS Vector DB",
        "LangSmith Tracing",
        "Prompt Engineering",
      ],
    },
    {
      title: "MLOps & Cloud Deployment",
      icon: GitBranch,
      color: "magenta",
      badge: "border-pink-500/30 bg-pink-500/10 text-pink-300",
      border: "border-pink-500/30 hover:border-pink-400",
      description: "Experiment tracking, model & data versioning, containerization & automated CI/CD.",
      skills: [
        "MLflow",
        "DVC",
        "DagsHub",
        "FastAPI",
        "Docker",
        "GitHub Actions",
        "AWS EC2",
        "Streamlit",
        "Nginx Reverse Proxy",
      ],
    },
    {
      title: "Core Machine Learning & NLP",
      icon: Cpu,
      color: "cyan",
      badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      border: "border-cyan-500/30 hover:border-cyan-400",
      description: "Supervised & unsupervised learning, classification, ensemble models & feature extraction.",
      skills: [
        "Scikit-learn",
        "Random Forest",
        "LightGBM",
        "Regression Models",
        "SVM & Naive Bayes",
        "Ensemble Methods",
        "NLTK & TF-IDF",
        "Feature Engineering",
        "Cross-Validation",
      ],
    },
    {
      title: "Programming, SQL & Analytics",
      icon: BarChart3,
      color: "purple",
      badge: "border-purple-500/30 bg-purple-500/10 text-purple-300",
      border: "border-purple-500/30 hover:border-purple-400",
      description: "Data wrangling, statistical analysis, interactive dashboards & web scraping.",
      skills: [
        "Python",
        "Pandas & NumPy",
        "SQL / MySQL",
        "EDA & Plotly",
        "Matplotlib & Seaborn",
        "BeautifulSoup & Selenium",
        "Advanced Excel",
        "Git & Linux CLI",
      ],
    },
  ];

  const credentials = [
    {
      type: "Certification",
      title: "Enhancing Soft Skills and Personality",
      issuer: "IIT Kanpur (8 Weeks Course)",
      metric: "Elite Certificate · 65% Score",
      period: "Feb – Apr 2025",
      badgeColor: "border-amber-500/30 bg-amber-500/10 text-amber-300",
      certificateUrl: "https://drive.google.com/file/d/1prUoA807jTBVgM388qBiJkYgpszfJVR3/view",
    },
    {
      type: "Virtual Experience",
      title: "Data Visualization Virtual Experience",
      issuer: "Tata Group (Forage)",
      metric: "Executive Business Insights",
      period: "Dec 2025 – Apr 2026",
      badgeColor: "border-blue-500/30 bg-blue-500/10 text-blue-300",
      certificateUrl: "https://drive.google.com/file/d/1km1H6LmGaDg-0zwcCn6v0-UifJP5yigU/view?usp=sharing",
    },
    {
      type: "Internship Training",
      title: "Machine Learning Practical Internship",
      issuer: "InAmigos Foundation",
      metric: "Computer Vision & ML Applications",
      period: "Oct 2026",
      badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      certificateUrl: "https://drive.google.com/file/d/1enMwKkcV0jGPtH2IxTQtj8mBHb--YQPU/view?usp=sharing",
    },
  ];

  return (
    <section id="skills" className="relative border-b border-white/[0.08] bg-[#0A0F1D] py-24 sm:py-28">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 h-80 w-80 rounded-full bg-indigo-600/10 blur-[130px]" />
        <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-pink-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-2 font-semibold">
            02 / TECHNICAL ARCHITECTURE
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Skills Bento &amp; Technical Capabilities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Hands-on technical proficiency across GenAI agent frameworks, reproducible MLOps pipelines, and production backend delivery.
          </p>
        </div>

        {/* 4-Card Skills Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillClusters.map((cluster, idx) => {
            const Icon = cluster.icon;
            return (
              <motion.div
                key={cluster.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`group rounded-2xl border ${cluster.border} bg-[#0E1626]/80 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {cluster.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {cluster.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${cluster.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications & Education Showcase Bar */}
        <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#0E1626]/60 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/[0.08] pb-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Award className="h-4 w-4" />
                <span>Verified Certifications &amp; Academic Honors</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                Academic Background &amp; Specialized Training
              </h3>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
              <GraduationCap className="h-4 w-4" />
              <span>IES College of Technology (CGPA 7.36)</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {credentials.map((cred, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:bg-white/[0.05]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${cred.badgeColor}`}>
                      {cred.type}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {cred.period}
                    </span>
                  </div>
                  <h4 className="mt-3 font-semibold text-sm text-white">
                    {cred.title}
                  </h4>
                  <div className="text-xs text-zinc-300 mt-1">
                    {cred.issuer}
                  </div>
                  <div className="mt-3 font-mono text-xs font-medium text-emerald-400">
                    {cred.metric}
                  </div>
                </div>

                {cred.certificateUrl && (
                  <div className="mt-4 pt-3 border-t border-white/[0.06]">
                    <a
                      href={cred.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>View Verified Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
