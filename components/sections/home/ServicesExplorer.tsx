"use client";

import Link from "next/link";
import { useState } from "react";
import type { Service } from "@/types/common";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function ServicesExplorer({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0];
  if (!active) return null;

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
      {/* Left: Interactive numbered service index */}
      <div role="tablist" aria-label="Engineering Services" className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {services.map((service, index) => {
          const selected = index === activeIndex;
          return (
            <div key={service.id} className="py-1">
              <button
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-4 text-left transition-colors",
                  selected ? "bg-white/[0.05] text-white" : "text-zinc-400 hover:bg-white/[0.02] hover:text-zinc-200",
                )}
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      selected ? "text-cyan-300" : "text-zinc-500 group-hover:text-zinc-300",
                    )}
                  >
                    {service.number}
                  </span>
                  <span className="truncate font-display text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                    {service.title}
                  </span>
                </span>
                <Icon
                  name="arrow-right"
                  size={16}
                  className={cn(
                    "shrink-0 transition-transform duration-200",
                    selected ? "translate-x-0.5 text-indigo-400" : "text-zinc-600 group-hover:translate-x-0.5",
                  )}
                />
              </button>

              {/* Inline detail on mobile (< lg) */}
              {selected && (
                <div className="px-4 pt-2 pb-4 lg:hidden">
                  <p className="text-sm leading-relaxed text-zinc-300">{service.description}</p>
                  {service.included && (
                    <ul className="mt-4 space-y-1.5">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-zinc-400">
                          <span aria-hidden className="size-1 rounded-full bg-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={`/services#${service.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-indigo-200"
                  >
                    View service scope
                    <Icon name="arrow-up-right" size={14} />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Architectural detail stage (desktop lg+) */}
      <div
        role="tabpanel"
        aria-label={active.title}
        className="hidden rounded-[24px] border border-white/[0.1] bg-[#121521] p-8 lg:sticky lg:top-24 lg:block"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 place-items-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
              <Icon name={active.icon} size={22} />
            </span>
            <div>
              <p className="font-mono text-xs text-cyan-300">Discipline {active.number}</p>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">{active.title}</h3>
            </div>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-zinc-300">{active.description}</p>

        {active.included && active.included.length > 0 && (
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">Core Deliverables</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm text-zinc-200"
                >
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
          <Link
            href={`/services#${active.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#070913] transition-colors hover:bg-zinc-200"
          >
            Explore {active.title}
            <Icon name="arrow-up-right" size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
