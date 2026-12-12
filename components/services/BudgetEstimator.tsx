"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  complexityLevels,
  estimatorCategories,
  featureCounts,
  timelineExpectations,
} from "@/data/estimatorConfig";
import { trackEvent } from "@/lib/analytics";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Interactive project scope and timeline planner for /project-estimator.
 * Intentionally withholds fixed public pricing so clients connect for a tailored quote.
 */
export function BudgetEstimator() {
  const [categoryId, setCategoryId] = useState<string>("fullstack");
  const [complexityId, setComplexityId] = useState<string>("growth");
  const [featureCountId, setFeatureCountId] = useState<string>("medium");
  const [needsAuth, setNeedsAuth] = useState(true);
  const [needsIntegrations, setNeedsIntegrations] = useState(true);
  const [needsAdmin, setNeedsAdmin] = useState(false);
  const [needsDesign, setNeedsDesign] = useState(true);
  const [preferredStack, setPreferredStack] = useState("");
  const [timelineId, setTimelineId] = useState<string>("balanced");

  const category = estimatorCategories.find((c) => c.id === categoryId) ?? estimatorCategories[0];
  const complexity = complexityLevels.find((c) => c.id === complexityId) ?? complexityLevels[1];
  const featureCount = featureCounts.find((f) => f.id === featureCountId) ?? featureCounts[1];
  const timeline = timelineExpectations.find((t) => t.id === timelineId) ?? timelineExpectations[1];

  const estimate = useMemo(() => {
    const minWeeks = Math.max(
      2,
      Math.round(category.baseWeeks * complexity.weekFactor + featureCount.addWeeks + (needsAdmin ? 1 : 0)),
    );
    const maxWeeks = minWeeks + 3;

    const selectedOptions = [
      needsAuth ? "Authentication & User Roles" : null,
      needsIntegrations ? "Third-Party Integrations" : null,
      needsAdmin ? "Admin Dashboard" : null,
      needsDesign ? "UI/UX Design" : null,
    ].filter(Boolean) as string[];

    const scopeTier =
      complexityId === "enterprise" || featureCountId === "large"
        ? "Enterprise / Full-Scale Build"
        : complexityId === "starter" && featureCountId === "core"
          ? "Focused MVP Sprint"
          : "Multi-Phase Production Build";

    const subject = `Custom Quote Request: ${category.label}`;
    const message = [
      `Category: ${category.label}`,
      `Complexity: ${complexity.label}`,
      `Feature Scope: ${featureCount.label}`,
      `Requirements: ${selectedOptions.length > 0 ? selectedOptions.join(", ") : "Standard core build"}`,
      `Preferred Tech Stack: ${preferredStack.trim() || "Team Recommends (Any Stack)"}`,
      `Expected Timeline: ${timeline.label} (~${minWeeks}-${maxWeeks} weeks)`,
      `Scope Tier: ${scopeTier}`,
      "",
      "Please share a tailored quote and next steps for this project:",
    ].join("\n");

    return { minWeeks, maxWeeks, selectedOptions, scopeTier, subject, message };
  }, [
    category,
    complexity,
    complexityId,
    featureCount,
    featureCountId,
    needsAdmin,
    needsAuth,
    needsDesign,
    needsIntegrations,
    preferredStack,
    timeline,
  ]);

  const contactHref = `/contact?subject=${encodeURIComponent(estimate.subject)}&message=${encodeURIComponent(estimate.message)}`;
  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName} team, I'd like a custom quote for this project scope:\n\n${estimate.message}`,
  )}`;

  function markStarted() {
    trackEvent("scope_builder_started", { tool: "project_estimator" }, { onceKey: "project_estimator" });
  }

  return (
    <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        {/* Left: Controls */}
        <div className="space-y-7">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">1. Project Category</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {estimatorCategories.map((item) => {
                const active = item.id === categoryId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      markStarted();
                      setCategoryId(item.id);
                    }}
                    className={cn(
                      "cursor-pointer rounded-2xl border px-3.5 py-3 text-left text-sm font-medium transition-all",
                      active
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#65D9E8]/40 hover:text-white",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">2. Complexity</p>
              <div className="mt-3 space-y-2">
                {complexityLevels.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={complexityId === item.id}
                    onClick={() => {
                      markStarted();
                      setComplexityId(item.id);
                    }}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors",
                      complexityId === item.id
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#65D9E8]/40 hover:text-white",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">3. Number of Features</p>
              <div className="mt-3 space-y-2">
                {featureCounts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={featureCountId === item.id}
                    onClick={() => {
                      markStarted();
                      setFeatureCountId(item.id);
                    }}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors",
                      featureCountId === item.id
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#65D9E8]/40 hover:text-white",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">4. Technical &amp; Design Requirements</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "Authentication & User Roles", active: needsAuth, toggle: () => setNeedsAuth((v) => !v) },
                { label: "Third-Party Integrations", active: needsIntegrations, toggle: () => setNeedsIntegrations((v) => !v) },
                { label: "Admin Dashboard", active: needsAdmin, toggle: () => setNeedsAdmin((v) => !v) },
                { label: "UI/UX Design", active: needsDesign, toggle: () => setNeedsDesign((v) => !v) },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  aria-pressed={opt.active}
                  onClick={() => {
                    markStarted();
                    opt.toggle();
                  }}
                  className={cn(
                    "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
                    opt.active
                      ? "border-[#65D9E8]/70 bg-[#65D9E8]/15 text-[#65D9E8]"
                      : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:border-[#65D9E8]/40 hover:text-white",
                  )}
                >
                  {opt.active && <Icon name="check" size={13} strokeWidth={2.5} />}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="budget-stack" className="block font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">
                5. Preferred Technology Stack
              </label>
              <input
                id="budget-stack"
                type="text"
                value={preferredStack}
                onChange={(e) => setPreferredStack(e.target.value)}
                placeholder="e.g. React Native, Flutter, Next.js, Go, Python, .NET"
                className="mt-2.5 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20"
              />
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">6. Expected Timeline</p>
              <div className="mt-2.5 space-y-2">
                {timelineExpectations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={timelineId === item.id}
                    onClick={() => {
                      markStarted();
                      setTimelineId(item.id);
                    }}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs transition-colors",
                      timelineId === item.id
                        ? "border-[#A477FF] bg-[#A477FF]/18 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#A477FF]/45 hover:text-white",
                    )}
                  >
                    <span className="font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Output Summary (No public fixed price) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#555BFF]/30 bg-[#080A0F]/90 p-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A477FF] uppercase">Project Scope Summary</p>
            <p className="mt-2 font-display text-2xl font-extrabold text-white">{estimate.scopeTier}</p>
            <p className="mt-1 font-mono text-xs text-[#65D9E8]">
              Indicative delivery: {estimate.minWeeks}–{estimate.maxWeeks} weeks
            </p>

            <div className="mt-4 rounded-xl border border-[#555BFF]/30 bg-[#555BFF]/10 p-3.5 text-xs leading-relaxed text-[#E8EAF0]/85">
              <strong className="text-white">Custom Quote on Request:</strong> Every project has unique architecture and team needs. Share this scope with us to get a tailored proposal.
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5 text-xs">
              <div>
                <dt className="font-mono text-[#E8EAF0]/50 uppercase">Category</dt>
                <dd className="mt-0.5 text-sm font-medium text-[#E8EAF0]">{category.label}</dd>
              </div>
              <div>
                <dt className="font-mono text-[#E8EAF0]/50 uppercase">Scope &amp; Complexity</dt>
                <dd className="mt-0.5 text-[#E8EAF0]/80">{complexity.label} · {featureCount.label}</dd>
              </div>
              <div>
                <dt className="font-mono text-[#E8EAF0]/50 uppercase">Included Modules</dt>
                <dd className="mt-0.5 text-[#E8EAF0]/80">
                  {estimate.selectedOptions.length > 0 ? estimate.selectedOptions.join(", ") : "Core build"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[#E8EAF0]/50 uppercase">Preferred Stack</dt>
                <dd className="mt-0.5 font-mono text-[#65D9E8]">
                  {preferredStack.trim() || "Team Recommends (Any Stack)"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5">
            <Link
              href={contactHref}
              onClick={() => trackEvent("scope_builder_completed", { tool: "project_estimator" })}
              className="sheen flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#555BFF] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff]"
            >
              <span>Get Custom Quote (Contact Us)</span>
              <Icon name="arrow-right" size={16} />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { source: "project_estimator" })}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E8EAF0]/18 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/50 hover:bg-white/[0.08]"
            >
              <span>Discuss on WhatsApp</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
            <a
              href="#discovery-call"
              className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-[#A477FF]/30 bg-[#A477FF]/10 px-5 py-2 font-mono text-xs text-[#A477FF] transition-colors hover:bg-[#A477FF]/20"
            >
              <span>Book a Discovery Call ↓</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
