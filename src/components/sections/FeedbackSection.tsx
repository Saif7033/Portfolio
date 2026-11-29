"use client";

import { useState } from "react";
import { MessageSquare, Send, CheckCircle2, User, Building, Sparkles, AlertCircle } from "lucide-react";
import type { ProjectFeedback } from "@/lib/db";

const FEEDBACK_CATEGORIES = [
  "Architecture & Scaling",
  "MLOps & CI/CD",
  "Code Quality & Testing",
  "ML Design / Data",
  "UI/UX & Accessibility",
];

interface FeedbackSectionProps {
  projectSlug: string;
  projectTitle: string;
  initialFeedback: ProjectFeedback[];
}

export function FeedbackSection({
  projectSlug,
  projectTitle,
  initialFeedback = [],
}: FeedbackSectionProps) {
  const [feedbackList, setFeedbackList] = useState<ProjectFeedback[]>(initialFeedback);
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [feedbackType, setFeedbackType] = useState(FEEDBACK_CATEGORIES[0]);
  const [content, setContent] = useState("");
  const [hpWebsite, setHpWebsite] = useState(""); // Anti-spam honeypot
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!authorName.trim() || authorName.trim().length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (!authorRole.trim() || authorRole.trim().length < 2) {
      setErrorMessage("Please enter your role or organization (e.g., Senior SWE, Interviewer).");
      return;
    }

    if (!content.trim() || content.trim().length < 10) {
      setErrorMessage("Please provide thoughtful feedback (at least 10 characters).");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_slug: projectSlug,
          author_name: authorName.trim(),
          author_role: authorRole.trim(),
          feedback_type: feedbackType,
          content: content.trim(),
          hp_website: hpWebsite,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit feedback.");
      }

      if (data.feedback) {
        // Optimistically prepend to feed
        setFeedbackList((prev) => [data.feedback, ...prev]);
      }

      // Reset form
      setContent("");
      setAuthorName("");
      setAuthorRole("");
      setSubmittedSuccess(true);
      setTimeout(() => setSubmittedSuccess(false), 6000);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimestamp = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";
  };

  return (
    <section className="mt-14 rounded-2xl border border-white/10 bg-[#0D1526]/80 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <MessageSquare className="h-4 w-4" />
            <span>Interviewer &amp; Peer Review Thread</span>
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Public Critique &amp; Technical Feedback
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 max-w-2xl">
            Interviewing me or have suggestions to improve {projectTitle}? Your critique publishes immediately below to encourage open technical growth and discussion.
          </p>
        </div>
        <div className="flex items-center gap-1.5 self-start sm:self-center rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 font-mono text-xs text-emerald-300">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span>{feedbackList.length} Public Review{feedbackList.length === 1 ? "" : "s"}</span>
        </div>
      </div>

      {/* Submission Form */}
      <form onSubmit={handleSubmit} className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-7">
        <h3 className="text-sm font-semibold text-white">
          Leave Feedback for Saif
        </h3>
        <p className="mt-0.5 text-xs text-zinc-400">
          No sign-in required. Feedback publishes immediately and dispatches an instant alert directly to my phone.
        </p>

        {/* Hidden Honeypot */}
        <div style={{ display: "none" }} aria-hidden="true">
          <label htmlFor="hp_website">Leave this empty</label>
          <input
            id="hp_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={hpWebsite}
            onChange={(e) => setHpWebsite(e.target.value)}
          />
        </div>

        {/* Category Selector Pills */}
        <div className="mt-4">
          <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
            Review Focus Area
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {FEEDBACK_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFeedbackType(cat)}
                className={`rounded-lg px-3 py-1 text-xs font-mono font-medium transition-all ${
                  feedbackType === cat
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Name and Role Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
              <User className="h-3.5 w-3.5 text-zinc-500" />
              <span>Your Name *</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alex Rivera"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#090E1A] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
              <Building className="h-3.5 w-3.5 text-zinc-500" />
              <span>Role / Company *</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Senior ML Engineer, Interviewer"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#090E1A] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
            />
          </div>
        </div>

        {/* Comment Textarea */}
        <div className="mt-4">
          <label className="text-xs font-medium text-zinc-300">
            Feedback &amp; Technical Critique *
          </label>
          <textarea
            required
            rows={4}
            placeholder="What impressed you about this system? What architectural, algorithmic, or edge-case improvements would you recommend?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#090E1A] p-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
          />
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Success Alert */}
        {submittedSuccess && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Thank you! Your feedback has been published live and an alert was dispatched to Saif.</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[11px] text-zinc-500">
            {content.length} / 3000 chars
          </span>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Submitting...</span>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                <span>Publish Feedback</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Feed of Public Feedback */}
      <div className="mt-10">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Public Discussion &amp; Reviews ({feedbackList.length})
        </h3>

        {feedbackList.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-white/10 p-8 text-center bg-white/[0.01]">
            <MessageSquare className="mx-auto h-8 w-8 text-zinc-600" />
            <h4 className="mt-2 text-sm font-semibold text-zinc-300">No public feedback yet</h4>
            <p className="mt-1 text-xs text-zinc-500">
              Be the first interviewer or fellow engineer to review this project.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {feedbackList.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 transition-all hover:bg-white/[0.05]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 font-mono text-xs font-bold text-white shadow-sm">
                      {getInitials(item.author_name)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {item.author_name}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                          {item.author_role}
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {formatTimestamp(item.created_at)}
                      </div>
                    </div>
                  </div>

                  {item.feedback_type && (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                      {item.feedback_type}
                    </span>
                  )}
                </div>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-zinc-300 whitespace-pre-line">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
