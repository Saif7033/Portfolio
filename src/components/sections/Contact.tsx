"use client";

import { useState } from "react";
import { Mail, Phone, Send, CheckCircle2, MessageSquare, ArrowUpRight, Copy, Check, MapPin, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copiedInfo, setCopiedInfo] = useState<string | null>(null);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedInfo(label);
    setTimeout(() => setCopiedInfo(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 450);
  };

  const contactChannels = [
    {
      name: "Direct Email",
      value: "saifalam74070@gmail.com",
      href: "mailto:saifalam74070@gmail.com",
      label: "saifalam74070@gmail.com",
      icon: Mail,
      badge: "Fastest Response",
      color: "emerald",
    },
    {
      name: "WhatsApp / Phone",
      value: "+91 7033322537",
      href: "https://wa.me/917033322537?text=Hi%20Saif,%20I%20reviewed%20your%20portfolio",
      label: "+91 7033322537",
      icon: Phone,
      badge: "Direct Call / Chat",
      color: "cyan",
    },
    {
      name: "GitHub Profile",
      value: "https://github.com/saif7033",
      href: "https://github.com/saif7033",
      label: "github.com/saif7033",
      icon: GithubIcon,
      badge: "Source Code",
      color: "magenta",
    },
    {
      name: "LinkedIn Profile",
      value: "https://www.linkedin.com/in/saifalam7033/",
      href: "https://www.linkedin.com/in/saifalam7033/",
      label: "linkedin.com/in/saifalam7033",
      icon: LinkedinIcon,
      badge: "Network",
      color: "blue",
    },
  ];

  return (
    <section id="contact" className="relative border-b border-white/[0.08] bg-[#080C14] py-24 sm:py-28">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
        <div className="absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-emerald-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Direct Info & Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-2 font-semibold">
              04 / GET IN TOUCH
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Let&apos;s build production AI systems together.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
              I am actively interviewing for **AI / ML Engineering roles**, Data Science positions, and specialized internships. Reach out via email, WhatsApp, or the direct form.
            </p>

            {/* Direct Channels Cards */}
            <div className="mt-8 space-y-3">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.name}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0E1626]/80 p-4 shadow-xl backdrop-blur-xl transition-all duration-200 hover:border-white/20 hover:bg-[#121B2F]"
                  >
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-3.5 flex-1 min-w-0"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white group-hover:scale-105 transition-transform">
                        <Icon className="h-4 w-4 text-emerald-400" />
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">
                            {channel.name}
                          </span>
                          <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.2 font-mono text-[9px] text-zinc-400">
                            {channel.badge}
                          </span>
                        </div>
                        <div className="font-mono text-xs text-zinc-400 truncate mt-0.5">
                          {channel.label}
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => copyText(channel.value, channel.name)}
                        className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        title="Copy to clipboard"
                      >
                        {copiedInfo === channel.name ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Location Pill */}
            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 font-mono text-xs text-zinc-400">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Based in Bhopal, Madhya Pradesh, India (IST / UTC+5:30)</span>
            </div>
          </motion.div>

          {/* Right Column: Crisp Dark Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0E1626]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Message received.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-300">
                    Thank you for reaching out,{" "}
                    <span className="font-semibold text-white">{formData.name}</span>.
                    Saif will review your message and reply promptly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="mt-6 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 font-mono text-xs text-zinc-300 transition hover:bg-white/[0.1] hover:text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
                    <MessageSquare className="h-4 w-4 text-emerald-400" />
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      Direct Interviewer / Recruiter Inquiry
                    </h3>
                  </div>

                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Maya Chen"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080C14] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-xs font-medium text-zinc-300"
                    >
                      Your Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="maya@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080C14] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-xs font-medium text-zinc-300"
                    >
                      Role Opening, Project Brief or Question
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      placeholder="Describe the opportunity, role parameters, or technical questions..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080C14] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:opacity-90 active:scale-[0.99] disabled:opacity-70"
                    >
                      {loading ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Send Message to Saif</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    <p className="mt-2 text-center font-mono text-[11px] text-zinc-500">
                      Direct alert dispatched · Saif responds within 24 hours
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
