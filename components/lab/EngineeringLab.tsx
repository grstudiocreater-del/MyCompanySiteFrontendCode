"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { LabExperiment } from "@/data/lab";
import { cn } from "@/lib/utils";

const categories = ["All", "Mobile", "Web & Edge", "Real-Time", "AI & Privacy"] as const;

export function EngineeringLab({ experiments }: { experiments: LabExperiment[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [search, setSearch] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>(experiments[0]?.slug ?? "");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return experiments.filter((exp) => {
      const catMatch = category === "All" || exp.category === category;
      const searchMatch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.techStack.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });
  }, [category, experiments, search]);

  const active = filtered.find((e) => e.slug === activeSlug) ?? filtered[0] ?? null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter lab experiments" className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "min-h-9 rounded-full border px-3.5 py-1 font-mono text-xs transition-colors",
                category === cat
                  ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                  : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:text-white",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search experiments..."
          aria-label="Search engineering lab"
          className="w-full rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-4 py-2 text-sm text-[#E8EAF0] placeholder:text-[#E8EAF0]/40 focus:border-[#555BFF] focus:outline-none sm:w-64"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/60 p-8 text-center text-sm text-[#E8EAF0]/65">
          No experiments match your search.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Experiment List */}
          <div className="space-y-3">
            {filtered.map((exp) => {
              const isSelected = active?.slug === exp.slug;
              return (
                <button
                  key={exp.slug}
                  type="button"
                  onClick={() => setActiveSlug(exp.slug)}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-all",
                    isSelected
                      ? "border-[#555BFF] bg-[#555BFF]/15 shadow-[0_0_20px_rgba(85,91,255,0.18)]"
                      : "border-[#E8EAF0]/12 bg-[#171B26]/75 hover:border-[#65D9E8]/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">
                      {exp.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#E8EAF0]/50">
                      {exp.techStack.slice(0, 2).join(" · ")}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#E8EAF0]">{exp.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8EAF0]/70">{exp.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Active Experiment Detail + Code */}
          {active && (
            <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
                Experiment Inspector // {active.category}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">{active.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/75">{active.explanation}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {active.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F]/80 px-2.5 py-1 font-mono text-[11px] text-[#65D9E8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F] p-4">
                <p className="mb-2 font-mono text-[10px] tracking-wider text-[#E8EAF0]/45 uppercase">
                  Reference Implementation
                </p>
                <pre className="font-mono text-xs leading-relaxed text-[#E8EAF0]/90">
                  <code>{active.codeSnippet}</code>
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={active.demoHref}
                  className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-5 py-2 text-xs font-medium text-white hover:bg-[#6469ff]"
                >
                  <span>Open Related Demo / Product</span>
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
