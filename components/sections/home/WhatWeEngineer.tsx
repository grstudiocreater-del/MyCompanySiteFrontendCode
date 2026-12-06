"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type EngineeringDiscipline = {
  id: string;
  num: string;
  title: string;
  summary: string;
  layers: [string, string, string];
  deliverables: string[];
};

const DISCIPLINES: EngineeringDiscipline[] = [
  {
    id: "mobile",
    num: "01",
    title: "Mobile Application Development",
    summary:
      "Native Android (Kotlin, Jetpack Compose) and cross-platform React Native applications engineered for crisp 60fps interaction and dependable offline sync.",
    layers: ["Kotlin / React Native", "Offline Sync & State", "Google Play Release"],
    deliverables: ["Product scoping & user flows", "Native & cross-platform UI", "Offline-first caching", "Play Store release prep"],
  },
  {
    id: "web",
    num: "02",
    title: "Web Platforms and SaaS",
    summary:
      "Fast, search-friendly web applications and SaaS interfaces built on Next.js App Router, React, TypeScript, and edge runtimes.",
    layers: ["Edge CDN / Workers", "Next.js App Router", "Auth & Dashboard UI"],
    deliverables: ["Responsive editorial interfaces", "Performance-minded SSR", "Accounts & authentication", "SEO & structured metadata"],
  },
  {
    id: "backend",
    num: "03",
    title: "Backend and API Engineering",
    summary:
      "Cleanly modeled data layers, REST APIs, and real-time bidirectional WebSocket pipelines built to stay maintainable under load.",
    layers: ["API Gateway / REST", "Socket.IO / Real-Time", "Data & Telemetry"],
    deliverables: ["API design & documentation", "Relational & real-time data", "Third-party integrations", "Logging & diagnostics"],
  },
  {
    id: "uiux",
    num: "04",
    title: "UI/UX and Product Development",
    summary:
      "From design tokens and spatial hierarchy to accessible component primitives, spacing, states, and purposeful motion.",
    layers: ["Design Token System", "Accessible Primitives", "Motion & Micro-UX"],
    deliverables: ["Reusable UI systems", "Interaction & motion polish", "WCAG accessibility checks", "Cross-device QA"],
  },
];

export function WhatWeEngineer() {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);
  const current = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0];
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="what-we-engineer"
      ref={sectionRef}
      aria-labelledby="engineer-title"
      className={cn(
        "relative border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28",
        !inView && "is-paused",
      )}
    >
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
              04 // What We Engineer
            </p>
            <h2
              id="engineer-title"
              className="mt-3 font-display text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Systems built from interface to infrastructure.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#E8EAF0]/70 uppercase transition-colors hover:text-[#65D9E8]"
          >
            <span>Explore all services</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Interactive Discipline Selector */}
          <div role="tablist" aria-label="Engineering disciplines" className="space-y-3">
            {DISCIPLINES.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border px-5 py-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#555BFF]",
                    selected
                      ? "border-[#65D9E8]/45 bg-[#171B26] text-white shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
                      : "border-[#E8EAF0]/10 bg-white/[0.015] text-[#B4BAC6] hover:border-[#E8EAF0]/25 hover:bg-white/[0.03] hover:text-white",
                  )}
                >
                  {selected && (
                    <span
                      aria-hidden
                      className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#555BFF] to-[#65D9E8]"
                    />
                  )}
                  <div className="min-w-0 pl-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "font-mono text-xs tracking-widest uppercase",
                          selected ? "text-[#65D9E8]" : "text-[#9CA3AF]",
                        )}
                      >
                        {item.num}
                      </span>
                      {selected && (
                        <span className="rounded-full bg-[#65D9E8]/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                  </div>
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-sm transition-all duration-200",
                      selected
                        ? "border-[#65D9E8]/50 bg-[#65D9E8]/15 text-[#65D9E8]"
                        : "border-[#E8EAF0]/12 text-[#9CA3AF] group-hover:border-[#E8EAF0]/30 group-hover:text-white",
                    )}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Technical Blueprint Panel */}
          <div
            role="tabpanel"
            aria-label={current.title}
            className="flex flex-col justify-between rounded-3xl border border-[#E8EAF0]/14 bg-[#171B26]/85 p-6 sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                  {`Blueprint ${current.num} // Architecture`}
                </span>
                <span className="size-2.5 rounded-full bg-[#555BFF] shadow-[0_0_12px_#555BFF]" />
              </div>

              {/* Animated Hub-and-Spoke SVG Schematic */}
              <div className="mt-6 rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F] p-4 sm:p-6">
                <svg
                  key={current.id}
                  viewBox="0 0 480 150"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`${current.title} hub-and-spoke architecture diagram`}
                >
                  {/* Subtle elliptical orbital guide */}
                  <ellipse
                    cx="240"
                    cy="75"
                    rx="196"
                    ry="54"
                    fill="none"
                    stroke="#E8EAF0"
                    strokeOpacity="0.08"
                    strokeDasharray="4 6"
                  />

                  {/* Connecting Spokes with --i stagger + traveling signal */}
                  <path
                    d="M 116 42 Q 178 42 204 68"
                    fill="none"
                    stroke="#555BFF"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 0 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <path d="M 116 42 Q 178 42 204 68" fill="none" stroke="#65D9E8" strokeWidth="1.5" className="signal-dash" />

                  <path
                    d="M 116 108 Q 178 108 204 82"
                    fill="none"
                    stroke="#65D9E8"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 1 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <path d="M 116 108 Q 178 108 204 82" fill="none" stroke="#65D9E8" strokeWidth="1.5" className="signal-dash" />

                  <path
                    d="M 276 75 L 348 75"
                    fill="none"
                    stroke="#A477FF"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 2 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <path d="M 276 75 L 348 75" fill="none" stroke="#A477FF" strokeWidth="1.5" className="signal-dash" />

                  {/* Central GR Core Hub */}
                  <rect
                    x="196"
                    y="49"
                    width="88"
                    height="52"
                    rx="14"
                    fill="#171B26"
                    stroke="#65D9E8"
                    strokeWidth="1.6"
                    pathLength={1}
                    style={{ "--i": 0 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <text x="240" y="79" fill="#65D9E8" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="monospace">
                    GR CORE
                  </text>

                  {/* Spoke Nodes */}
                  <rect
                    x="10"
                    y="18"
                    width="120"
                    height="46"
                    rx="11"
                    fill="#171B26"
                    stroke="#555BFF"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 1 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <text x="70" y="45" fill="#E8EAF0" fontSize="10.5" textAnchor="middle" fontFamily="monospace">
                    {current.layers[0]}
                  </text>

                  <rect
                    x="10"
                    y="86"
                    width="120"
                    height="46"
                    rx="11"
                    fill="#171B26"
                    stroke="#65D9E8"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 2 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <text x="70" y="113" fill="#E8EAF0" fontSize="10.5" textAnchor="middle" fontFamily="monospace">
                    {current.layers[1]}
                  </text>

                  <rect
                    x="348"
                    y="52"
                    width="122"
                    height="46"
                    rx="11"
                    fill="#171B26"
                    stroke="#A477FF"
                    strokeWidth="1.5"
                    pathLength={1}
                    style={{ "--i": 3 } as React.CSSProperties}
                    className="blueprint-draw"
                  />
                  <text x="409" y="79" fill="#E8EAF0" fontSize="10.5" textAnchor="middle" fontFamily="monospace">
                    {current.layers[2]}
                  </text>
                </svg>
              </div>

              <div key={`${current.id}-copy`} className="animate-[rise_0.35s_var(--ease-soft)_both]">
                <p className="mt-6 text-[15px] leading-relaxed text-[#D1D5DB] sm:text-base">{current.summary}</p>
              </div>
            </div>

            <ul
              key={`${current.id}-list`}
              className="mt-7 grid animate-[rise_0.4s_var(--ease-soft)_both] grid-cols-1 gap-3 border-t border-[#E8EAF0]/12 pt-6 sm:grid-cols-2"
            >
              {current.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2.5 text-sm text-[#B4BAC6]">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#65D9E8]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
