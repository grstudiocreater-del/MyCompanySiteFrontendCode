"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/product";
import { PointerParallax } from "@/components/sections/PointerParallax";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function HeroAppStage({ apps }: { apps: Product[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = apps[activeIndex] ?? apps[0];
  if (!active) return null;

  const isLive = active.status === "production";

  return (
    <div className="min-w-0">
      <PointerParallax className="relative">
        {/* Layered spatial frame with subtle desktop pointer tilt */}
        <div
          className="relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#0d101d] p-3 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-soft sm:p-4"
          style={{
            transform:
              "perspective(1200px) rotateY(calc(var(--px, 0) * 3deg)) rotateX(calc(var(--py, 0) * -2deg))",
          }}
        >
          {/* Stage Top Bar */}
          <div className="flex items-center justify-between gap-3 px-2 pb-3 text-xs">
            <div className="flex min-w-0 items-center gap-2.5">
              {active.icon && (
                <div className="relative size-7 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-[#121629] p-0.5">
                  <Image
                    src={active.icon}
                    alt=""
                    fill
                    sizes="28px"
                    className="object-contain"
                  />
                </div>
              )}
              <span className="truncate font-display text-sm font-semibold text-white">{active.name}</span>
            </div>

            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                isLive
                  ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                  : "border-amber-400/35 bg-amber-500/15 text-amber-300",
              )}
            >
              <span className={cn("size-1.5 rounded-full", isLive ? "bg-emerald-400" : "bg-amber-400")} />
              {isLive ? "Play Store Live" : "Closed Testing"}
            </span>
          </div>

          {/* Active App Banner — LCP element on initial load (KidLearn) */}
          <Link
            href={`/products/${active.slug}`}
            className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060811]"
          >
            {active.banner && (
              <picture key={active.slug} className="block size-full">
                <source
                  media="(max-width: 639px)"
                  srcSet={active.banner.replace(".webp", "-sm.webp")}
                  type="image/webp"
                />
                <img
                  src={active.banner}
                  alt={`${active.name} — ${active.tagline ?? active.category}`}
                  width={1024}
                  height={682}
                  fetchPriority={activeIndex === 0 ? "high" : "auto"}
                  decoding="async"
                  className="size-full object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                />
              </picture>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#070913]/95 via-[#070913]/60 to-transparent p-4 pt-12">
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] text-cyan-300/90">{active.packageId}</p>
                <p className="mt-0.5 line-clamp-1 text-sm text-zinc-200">{active.tagline}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#070913] transition-transform duration-200 group-hover:translate-x-0.5">
                Inspect
                <Icon name="arrow-up-right" size={13} />
              </span>
            </div>
          </Link>

          {/* Interactive 4-App Dock */}
          <div role="tablist" aria-label="Featured Studio Applications" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {apps.map((app, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={app.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "flex min-w-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors",
                    selected
                      ? "border-indigo-400/60 bg-indigo-500/15 text-white"
                      : "border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:bg-white/[0.05] hover:text-zinc-200",
                  )}
                >
                  {app.icon && (
                    <span className="relative size-7 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#121629] p-0.5">
                      <Image src={app.icon} alt="" fill sizes="28px" className="object-contain" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block truncate font-display text-xs font-semibold">{app.name}</span>
                    <span className="block truncate font-mono text-[10px] text-zinc-400">
                      {app.status === "production" ? "Live" : "Beta"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </PointerParallax>
    </div>
  );
}
