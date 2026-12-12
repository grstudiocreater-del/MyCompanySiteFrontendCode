"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { trackEvent } from "@/lib/analytics";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const platforms = [
  {
    id: "mobile",
    label: "Mobile Apps (iOS & Android)",
    stack: "Kotlin, Java, Swift, React Native, Flutter / Dart",
  },
  {
    id: "web",
    label: "Web Platforms & SaaS",
    stack: "TypeScript, JavaScript, React, Next.js, Angular, Vue",
  },
  {
    id: "backend",
    label: "Backend, APIs & Microservices",
    stack: "Node.js, Python, Go, Java / Spring Boot, C# / .NET, PHP, Rust",
  },
  {
    id: "fullstack",
    label: "Full-Stack / Custom Enterprise",
    stack: "Cross-platform Mobile + Web + Cloud (AWS, GCP, Cloudflare, Docker)",
  },
] as const;

const capabilities = [
  "Auth & User Roles",
  "Real-Time / WebSockets",
  "Maps & GPS Tracking",
  "Payments & Subscriptions",
  "AI / ML Integration",
  "Admin & Analytics Dashboard",
  "Third-Party API Sync",
  "Cloud & DevOps Setup",
] as const;

const timelines = [
  { id: "mvp", label: "Fast MVP (4-6 weeks)", note: "Core user flow, rapid validation, store/web launch" },
  { id: "standard", label: "Standard (2-3 months)", note: "Full feature set, polish, analytics & automated QA" },
  { id: "scale", label: "Full Scale (3+ months)", note: "Multi-team platform, scalable backend & ongoing iteration" },
] as const;

/**
 * Interactive project scope builder for potential clients on /services.
 */
export function ProjectEstimator() {
  const [platformId, setPlatformId] = useState<string>("fullstack");
  const [selectedCaps, setSelectedCaps] = useState<string[]>(["Auth & User Roles"]);
  const [preferredTech, setPreferredTech] = useState("");
  const [timelineId, setTimelineId] = useState<string>("standard");

  const platform = platforms.find((p) => p.id === platformId) ?? platforms[0];
  const timeline = timelines.find((t) => t.id === timelineId) ?? timelines[1];

  function toggleCap(cap: string) {
    trackEvent("scope_builder_started", { tool: "services_scope_builder" }, { onceKey: "services_scope" });
    setSelectedCaps((prev) =>
      prev.includes(cap) ? prev.filter((item) => item !== cap) : [...prev, cap],
    );
  }

  const summary = useMemo(() => {
    const capCount = selectedCaps.length;
    const tier =
      capCount <= 2 && timelineId === "mvp"
        ? "Focused MVP Sprint"
        : capCount >= 4 || timelineId === "scale"
          ? "Full-Scale Engineering Build"
          : "Multi-Phase Product Build";

    const stackText = preferredTech.trim() ? `${preferredTech.trim()} (${platform.stack})` : platform.stack;
    const subject = `Project Scope: ${platform.label} (${tier})`;
    const message = [
      `Platform: ${platform.label}`,
      `Tech / Languages: ${stackText}`,
      `Capabilities: ${selectedCaps.length > 0 ? selectedCaps.join(", ") : "Core features"}`,
      `Target Timeline: ${timeline.label}`,
      `Engagement Tier: ${tier}`,
      "",
      "Project goals / additional details:",
    ].join("\n");

    return { tier, stackText, subject, message };
  }, [platform, preferredTech, selectedCaps, timeline, timelineId]);

  const contactHref = `/contact?subject=${encodeURIComponent(summary.subject)}&message=${encodeURIComponent(summary.message)}`;
  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName} team, here is our project scope:\n\n${summary.message}`,
  )}`;

  return (
    <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        {/* Left: Interactive Options */}
        <div className="space-y-7">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">1. Solution Category</p>
            <div role="group" aria-label="Select platform" className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {platforms.map((item) => {
                const active = item.id === platformId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlatformId(item.id)}
                    className={cn(
                      "cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all",
                      active
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_20px_rgba(85,91,255,0.22)]"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#65D9E8]/40 hover:text-white",
                    )}
                  >
                    <span className="block font-display text-sm font-semibold">{item.label}</span>
                    <span className="mt-1 block font-mono text-[11px] text-[#E8EAF0]/55">{item.stack}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="estimator-tech" className="block font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">
              2. Preferred Language or Stack <span className="text-[#E8EAF0]/45">(Optional — our team supports all major stacks)</span>
            </label>
            <input
              id="estimator-tech"
              type="text"
              value={preferredTech}
              onChange={(e) => setPreferredTech(e.target.value)}
              placeholder="e.g. Python + React, Flutter + Go, .NET, Java Spring Boot, or Team Recommends"
              className="mt-2.5 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 transition-[border-color,box-shadow] duration-200 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20"
            />
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">
              3. Key Capabilities <span className="text-[#E8EAF0]/45">(Select all that apply)</span>
            </p>
            <div role="group" aria-label="Select capabilities" className="mt-3 flex flex-wrap gap-2">
              {capabilities.map((cap) => {
                const active = selectedCaps.includes(cap);
                return (
                  <button
                    key={cap}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleCap(cap)}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
                      active
                        ? "border-[#65D9E8]/70 bg-[#65D9E8]/15 text-[#65D9E8]"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:border-[#65D9E8]/40 hover:text-white",
                    )}
                  >
                    {active && <Icon name="check" size={13} strokeWidth={2.5} />}
                    <span>{cap}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">4. Target Timeline</p>
            <div role="group" aria-label="Select timeline" className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {timelines.map((item) => {
                const active = item.id === timelineId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTimelineId(item.id)}
                    className={cn(
                      "cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all",
                      active
                        ? "border-[#A477FF] bg-[#A477FF]/18 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:border-[#A477FF]/45 hover:text-white",
                    )}
                  >
                    <span className="block font-display text-sm font-semibold">{item.label}</span>
                    <span className="mt-1 block text-xs leading-snug text-[#E8EAF0]/55">{item.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Scope Summary */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#555BFF]/30 bg-[#080A0F]/90 p-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A477FF] uppercase">Scope Summary</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#E8EAF0]">{summary.tier}</h3>

            <dl className="mt-5 space-y-3 border-t border-[#E8EAF0]/10 pt-5 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[#E8EAF0]/50 uppercase">Solution</dt>
                <dd className="mt-0.5 font-medium text-[#E8EAF0]">{platform.label}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#E8EAF0]/50 uppercase">Supported Tech / Languages</dt>
                <dd className="mt-0.5 font-mono text-xs text-[#65D9E8]">{summary.stackText}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#E8EAF0]/50 uppercase">Selected Capabilities</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {selectedCaps.length > 0 ? (
                    selectedCaps.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-[#E8EAF0]/12 bg-[#171B26] px-2 py-0.5 font-mono text-[11px] text-[#E8EAF0]/80"
                      >
                        {cap}
                      </span>
                    ))
                  ) : (
                    <span className="text-[#E8EAF0]/55">Core application only</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#E8EAF0]/50 uppercase">Target Timeline</dt>
                <dd className="mt-0.5 font-medium text-[#E8EAF0]">{timeline.label}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5">
            <Link
              href={contactHref}
              onClick={() => trackEvent("scope_builder_completed", { tool: "services_scope_builder" })}
              className="sheen flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#555BFF] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff]"
            >
              <span>Send Scope to Contact Form</span>
              <Icon name="arrow-right" size={16} />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { source: "services_scope_builder" })}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E8EAF0]/18 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/50 hover:bg-white/[0.08]"
            >
              <span>Discuss on WhatsApp</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
