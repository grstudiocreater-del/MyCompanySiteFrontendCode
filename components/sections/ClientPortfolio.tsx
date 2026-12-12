"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { additionalEngineeringProjects, clientProjects } from "@/data/clientProjects";
import { cn, pad } from "@/lib/utils";

const stackFilters = ["All", "React Native", "Native Android", "Real-Time / Maps"] as const;

export function ClientPortfolio() {
  const [filter, setFilter] = useState<(typeof stackFilters)[number]>("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") return clientProjects;
    if (filter === "React Native") return clientProjects.filter((p) => p.stack.includes("React Native"));
    if (filter === "Native Android") return clientProjects.filter((p) => p.platforms.some((pl) => pl.includes("Android")) && p.stack.includes("Kotlin"));
    return clientProjects.filter((p) => p.stack.some((s) => s === "Socket.IO" || s === "Google Maps"));
  }, [filter]);
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="scroll-mt-20 border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-28"
    >
      <Container>
        {/* Header & Explicit Ownership Notice */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#A477FF] uppercase">
              <span className="size-1.5 rounded-full bg-[#A477FF]" />
              02 // Client &amp; Employment Portfolio
            </div>

            <h2
              id="portfolio-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Enterprise &amp; Client Projects
            </h2>

            <div className="mt-5 rounded-2xl border border-[#A477FF]/25 bg-[#171B26]/80 p-4 text-sm leading-relaxed text-[#E8EAF0]/75 backdrop-blur-md">
              <p>
                <strong className="font-semibold text-[#E8EAF0]">Ownership Notice:</strong> The projects below were
                architected and engineered by our founder while employed at external technology firms and client
                organizations (such as Paras Technologies). They are showcased here as engineering credentials to
                demonstrate technical capability and are owned by their respective organizations.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="https://rajput-govind-porfolio-dark.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A477FF]/35 bg-[#A477FF]/12 px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#E8EAF0] uppercase transition-all hover:border-[#A477FF] hover:bg-[#A477FF]/22"
            >
              <span>Founder Live Portfolio</span>
              <Icon name="arrow-up-right" size={15} />
            </a>
          </div>
        </Reveal>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8EAF0]/10 pb-5">
          <div role="group" aria-label="Filter client projects by technology" className="flex flex-wrap gap-2">
            {stackFilters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "min-h-9 rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-all",
                    active
                      ? "border-[#A477FF] bg-[#A477FF]/20 text-white shadow-[0_0_16px_rgba(164,119,255,0.25)]"
                      : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:border-[#A477FF]/45 hover:text-white",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs tracking-wider text-[#E8EAF0]/55 uppercase">
            Showing {String(filteredProjects.length).padStart(2, "0")} of {String(clientProjects.length).padStart(2, "0")} Case Studies
          </p>
        </div>

        {/* Featured Client / Employee Projects */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 90}>
              <article className="group relative flex h-full flex-col rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:border-[#A477FF]/50 hover:bg-[#171B26] hover:shadow-[0_24px_60px_-15px_rgba(164,119,255,0.22)] sm:p-8">
                {/* Top edge Violet prism accent */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#A477FF]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAF0]/10 pb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#A477FF]">{pad(index + 1)}</span>
                    <span className="rounded-full border border-[#A477FF]/30 bg-[#A477FF]/12 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#A477FF] uppercase">
                      Client / Employee Work
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#E8EAF0]/55">{project.platforms.join(" • ")}</span>
                </div>

                {/* Company Context */}
                <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#E8EAF0]/60">
                  <span className="size-1.5 rounded-full bg-[#A477FF]" />
                  <span>{project.companyContext}</span>
                </p>

                {/* Title & Subtitle */}
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0] transition-colors group-hover:text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A477FF]">{project.subtitle}</p>

                <p className="mt-4 text-[15px] leading-relaxed text-[#E8EAF0]/75">{project.summary}</p>

                {/* Key Contributions */}
                <div className="mt-6 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5">
                  <p className="font-mono text-[11px] font-medium tracking-wider text-[#E8EAF0]/55 uppercase">
                    Key Engineering Contributions
                  </p>
                  <ul className="space-y-2">
                    {project.keyContributions.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#E8EAF0]/80">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#A477FF]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E8EAF0]/10 pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F]/80 px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Attribution & Link */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EAF0]/10 pt-5">
                  <span className="font-mono text-xs text-[#E8EAF0]/55">
                    Role: <span className="text-[#E8EAF0]/85">{project.role}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-white transition-colors hover:text-[#65D9E8]"
                    >
                      <span>Case Study</span>
                      <Icon name="arrow-right" size={14} />
                    </Link>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(`Similar Build Inquiry (${project.title})`)}&message=${encodeURIComponent(`Hi GR Studio Creator,\n\nI saw "${project.title}" (${project.subtitle}) in your portfolio and would like to build something similar using ${project.stack.slice(0, 3).join(", ")}.\n\nProject details:`)}`}
                      className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-[#65D9E8] transition-colors hover:text-white"
                    >
                      <span>Build similar</span>
                      <Icon name="arrow-right" size={14} />
                    </Link>
                    <a
                      href={project.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-[#A477FF] transition-colors hover:text-[#65D9E8]"
                    >
                      <span>View in Portfolio</span>
                      <Icon name="arrow-up-right" size={14} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Additional Engineered Systems Strip */}
        <Reveal className="mt-12 rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/70 p-6 shadow-xl backdrop-blur-md sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#A477FF] uppercase">
                Additional Engineered Systems
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#E8EAF0] sm:text-2xl">
                More Applications Built for Enterprise Clients
              </h3>
            </div>
            <a
              href="https://rajput-govind-porfolio-dark.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] px-4 py-2 font-mono text-xs font-medium text-[#E8EAF0] transition-all hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
            >
              <span>Full CV &amp; Case Studies</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {additionalEngineeringProjects.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-5 transition-colors hover:border-[#A477FF]/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-lg font-bold text-[#E8EAF0]">{item.name}</p>
                  <span className="rounded-full border border-[#E8EAF0]/12 bg-[#171B26] px-2.5 py-0.5 font-mono text-[10px] text-[#E8EAF0]/60">
                    {item.company}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-[#A477FF]">{item.type}</p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#E8EAF0]/70">{item.summary}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
