"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { clientProjects } from "@/data/clientProjects";
import { cn } from "@/lib/utils";

const FEATURED_SLUGS = new Set(["stuc", "japan-like-a-local", "buyngo"]);

export function ClientCollaborations() {
  const featured = clientProjects.filter((p) => FEATURED_SLUGS.has(p.slug));
  const [expandedSlug, setExpandedSlug] = useState<string | null>(featured[0]?.slug ?? null);

  return (
    <section
      id="client-collaborations"
      aria-labelledby="collaborations-title"
      className="relative border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#A477FF] uppercase">
              05 // Client Collaborations — Client-Owned IP
            </p>
            <h2
              id="collaborations-title"
              className="mt-3 font-display text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Production engineering for external teams.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C7CDD8]">
              Systems engineered by Founder &amp; Lead Engineer <strong className="font-semibold text-white">Govind Rajput</strong> in employee or contractor roles (e.g.,{" "}
              <span className="text-white">Paras Technologies</span>). All intellectual property belongs strictly to the
              respective client companies—never presented as GR Studio Creator-owned products.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#E8EAF0]/70 uppercase transition-colors hover:text-[#65D9E8]"
          >
            <span>Full engineering portfolio</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-12 divide-y divide-[#E8EAF0]/10 border-y border-[#E8EAF0]/10">
          {featured.map((project, idx) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <Reveal key={project.slug} delay={idx * 90} className="group/row py-6 transition-colors hover:bg-white/[0.025] sm:px-3 sm:py-7">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                  className="grid w-full grid-cols-1 items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#555BFF] lg:grid-cols-[1.1fr_1.1fr_auto]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#9CA3AF]">0{idx + 1}</span>
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover/row:text-[#65D9E8] sm:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[15px] text-[#D1D5DB]">{project.subtitle}</p>
                    <p className="mt-1.5 font-mono text-xs text-[#C4A6FF]">{project.companyContext}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/12 px-3 py-1 font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase"
                      >
                        {platform}
                      </span>
                    ))}
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E8EAF0]/14 bg-[#171B26] px-3 py-1 font-mono text-[11px] text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <span className="rounded-full border border-[#E8EAF0]/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#E8EAF0]/85 uppercase">
                      {project.statusText}
                    </span>
                    <span
                      aria-hidden
                      className="hidden -skew-x-12 rounded-md bg-[#65D9E8] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-black uppercase opacity-0 transition-all duration-200 group-hover/row:opacity-100 lg:inline-block"
                    >
                      {isOpen ? "Close" : "Inspect"}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-8 items-center justify-center rounded-full border border-[#E8EAF0]/15 font-mono text-sm text-[#D1D5DB] transition-all duration-200 group-hover/row:border-[#65D9E8] group-hover/row:bg-[#65D9E8] group-hover/row:text-black",
                        isOpen && "rotate-45 border-[#65D9E8] bg-[#65D9E8] text-black",
                      )}
                    >
                      +
                    </span>
                  </div>
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-soft",
                    isOpen ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-6 rounded-2xl border border-[#E8EAF0]/14 bg-[#171B26]/80 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr]">
                      <div>
                        <p className="font-mono text-xs tracking-wider text-[#C4A6FF] uppercase">
                          Role: {project.role} · Attribution: Client-Owned IP
                        </p>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#E8EAF0]/90">{project.summary}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs tracking-wider text-[#65D9E8] uppercase">
                          Key Engineering Contributions
                        </p>
                        <ul className="mt-3 space-y-2">
                          {project.keyContributions.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#C7CDD8]">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#555BFF]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
