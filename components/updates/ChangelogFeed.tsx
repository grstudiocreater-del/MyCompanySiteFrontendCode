"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import type { ChangelogEntry } from "@/data/changelog";
import { cn } from "@/lib/utils";

type ChangelogFeedProps = {
  entries: ChangelogEntry[];
};

export function ChangelogFeed({ entries }: ChangelogFeedProps) {
  const [selectedApp, setSelectedApp] = useState<string>("All");
  const apps = useMemo(() => ["All", ...Array.from(new Set(entries.map((e) => e.productName)))], [entries]);

  const filtered = useMemo(() => {
    if (selectedApp === "All") return entries;
    return entries.filter((entry) => entry.productName === selectedApp);
  }, [entries, selectedApp]);

  return (
    <section aria-label="App updates and release notes" className="bg-[#080A0F] pt-10 pb-20 sm:pt-14 sm:pb-28">
      <Container>
        <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter updates by app" className="flex flex-wrap gap-2">
            {apps.map((app) => {
              const active = selectedApp === app;
              return (
                <button
                  key={app}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedApp(app)}
                  className={cn(
                    "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-all",
                    active
                      ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_18px_rgba(85,91,255,0.28)]"
                      : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:border-[#65D9E8]/45 hover:text-white",
                  )}
                >
                  {app}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs tracking-wider text-[#E8EAF0]/55 uppercase">
            {String(filtered.length).padStart(2, "0")} Release Tracks
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {filtered.map((entry) => {
            const isProd = entry.track === "Production";
            return (
              <article
                key={entry.id}
                className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#E8EAF0]/15 bg-[#080A0F]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#E8EAF0] uppercase">
                      {entry.productName}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase",
                        isProd
                          ? "border-[#65D9E8]/40 bg-[#65D9E8]/10 text-[#65D9E8]"
                          : "border-[#A477FF]/40 bg-[#A477FF]/10 text-[#A477FF]",
                      )}
                    >
                      <span className={cn("size-1.5 rounded-full", isProd ? "bg-[#65D9E8]" : "bg-[#A477FF]")} />
                      {entry.track}
                    </span>
                    <span className="font-mono text-xs text-[#E8EAF0]/55">{entry.version}</span>
                  </div>

                  <Link
                    href={`/products/${entry.productSlug}${isProd ? "" : "#beta-access"}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#65D9E8] transition-colors hover:text-white"
                  >
                    <span>{isProd ? "View App" : "Join Beta Track"}</span>
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
                  {entry.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#E8EAF0]/75 sm:text-base">
                  {entry.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/70 p-3.5 text-sm text-[#E8EAF0]/80"
                    >
                      <Icon name="check" size={14} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#65D9E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
