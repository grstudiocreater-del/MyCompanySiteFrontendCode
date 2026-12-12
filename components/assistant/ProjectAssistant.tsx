"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { AssistantSummary } from "@/app/api/assistant/route";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";

const sampleIdeas = [
  "I want to create an e-commerce application with delivery tracking and admin dashboard.",
  "I need a cross-platform booking app for local service providers with real-time chat.",
  "We want a B2B SaaS web portal with role-based access and automated reporting.",
];

export function ProjectAssistant() {
  const [idea, setIdea] = useState("");
  const [platforms, setPlatforms] = useState("Android, iOS & Web");
  const [timeline, setTimeline] = useState("2-3 months");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState<AssistantSummary | null>(null);

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          answers: { platforms, timeline },
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        summary?: AssistantSummary;
      } | null;

      if (!response.ok || !data?.ok || !data.summary) {
        setError(data?.error ?? "Unable to generate requirements right now.");
        return;
      }

      setSummary(data.summary);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const formattedMessage = summary
    ? [
        summary.overview,
        `Complexity: ${summary.complexity}`,
        `Indicative Timeline: ${summary.indicativeTimeline}`,
        `Suggested Modules: ${summary.suggestedModules.join(", ")}`,
        `Recommended Tech: ${summary.recommendedTech.join(", ")}`,
        `Integrations: ${summary.integrations.join(", ")}`,
        `Target Platforms: ${platforms}`,
      ].join("\n")
    : "";

  const contactHref = summary
    ? `/contact?subject=${encodeURIComponent("AI Requirement Summary")}&message=${encodeURIComponent(formattedMessage)}`
    : "/contact";

  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName} team, here is my project requirement summary:\n\n${formattedMessage}`,
  )}`;

  return (
    <div className="space-y-8">
      <form onSubmit={handleAnalyze} className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
          Describe Your Idea
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {sampleIdeas.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setIdea(sample)}
              className="rounded-full border border-[#E8EAF0]/12 bg-[#080A0F]/70 px-3 py-1 text-left text-xs text-[#E8EAF0]/75 hover:border-[#65D9E8]/50 hover:text-white"
            >
              {sample.slice(0, 52)}...
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="ai-idea" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
              Project Idea *
            </label>
            <textarea
              id="ai-idea"
              rows={4}
              required
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. I want to build an e-commerce app with payments, inventory, and live delivery tracking..."
              className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 p-4 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ai-platforms" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                Target Platforms
              </label>
              <input
                id="ai-platforms"
                type="text"
                value={platforms}
                onChange={(e) => setPlatforms(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ai-timeline" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                Preferred Timeline
              </label>
              <input
                id="ai-timeline"
                type="text"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {error && <p role="alert" className="mt-4 text-sm text-rose-400">{error}</p>}

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff] disabled:opacity-60"
          >
            <span>{loading ? "Analyzing..." : "Generate Structured Requirements"}</span>
            {!loading && <Icon name="spark" size={16} />}
          </button>
        </div>
      </form>

      {summary && (
        <div className="rounded-[28px] border border-[#555BFF]/35 bg-[#171B26]/85 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAF0]/10 pb-4">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                Requirement Blueprint ({summary.mode === "ai" ? "AI Assisted" : "Rule-Based Analysis"})
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">{summary.complexity}</h2>
            </div>
            <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-1 font-mono text-xs text-[#65D9E8]">
              {summary.indicativeTimeline}
            </span>
          </div>

          <p className="mt-4 text-sm text-[#E8EAF0]/80">{summary.overview}</p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4">
              <p className="font-mono text-[11px] text-[#A477FF] uppercase">Suggested Modules</p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#E8EAF0]/85">
                {summary.suggestedModules.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4">
              <p className="font-mono text-[11px] text-[#65D9E8] uppercase">Recommended Tech &amp; Integrations</p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#E8EAF0]/85">
                {[...summary.recommendedTech, ...summary.integrations].map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4">
            <p className="font-mono text-[11px] text-[#E8EAF0]/60 uppercase">Key Discovery Questions</p>
            <ul className="mt-2 space-y-1 text-xs text-[#E8EAF0]/75">
              {summary.clarifyingQuestions.map((q) => (
                <li key={q}>— {q}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-amber-200/90">{summary.pricingNote}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={contactHref}
              className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-5 py-2 text-sm font-medium text-white hover:bg-[#6469ff]"
            >
              <span>Send Requirements to GR Studio</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link
              href="/project-estimator"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E8EAF0]/18 bg-white/[0.04] px-5 py-2 text-sm font-medium text-[#E8EAF0] hover:text-white"
            >
              <span>Open Scope Planner</span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-5 py-2 text-sm font-medium text-[#65D9E8] hover:bg-[#65D9E8]/20"
            >
              <span>WhatsApp</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
