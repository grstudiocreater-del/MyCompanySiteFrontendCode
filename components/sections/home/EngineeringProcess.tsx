"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    code: "01",
    title: "DISCOVER",
    detail: "Align on users, technical constraints, and the smallest viable scope worth building.",
  },
  {
    code: "02",
    title: "DESIGN",
    detail: "Shape information hierarchy, design tokens, and interactive prototypes before heavy code.",
  },
  {
    code: "03",
    title: "ENGINEER",
    detail: "Develop in clean, reviewable vertical slices across mobile, web, and API layers.",
  },
  {
    code: "04",
    title: "TEST",
    detail: "Validate performance, offline edge cases, accessibility contrast, and device responsiveness.",
  },
  {
    code: "05",
    title: "LAUNCH",
    detail: "Ship reliably to Google Play, Cloudflare Workers, or production client infrastructure.",
  },
] as const;

export function EngineeringProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.2);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setProgress(1));
      return () => window.cancelAnimationFrame(raf);
    }

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const ratio = (vh * 0.78 - rect.top) / (rect.height * 0.85);
      setProgress(Math.min(1, Math.max(0.15, ratio)));
    };

    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="engineering-process"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
            06 // Our Engineering Process
          </p>
          <h2
            id="process-title"
            className="mt-3 max-w-2xl font-display text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
          >
            From first hypothesis to shipped software.
          </h2>
        </Reveal>

        {/* Connected 5-stage timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal track */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[19px] right-0 left-0 hidden h-[2px] bg-[#E8EAF0]/12 lg:block"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[#555BFF] via-[#A477FF] to-[#65D9E8] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>

          {/* Mobile vertical spine */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 bottom-0 left-[15px] w-[2px] bg-[#E8EAF0]/12 lg:hidden"
          >
            <div
              className="h-full w-full origin-top bg-gradient-to-b from-[#555BFF] via-[#A477FF] to-[#65D9E8] transition-transform duration-300 ease-out"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 pl-12 lg:grid-cols-5 lg:gap-5 lg:pl-0">
            {STAGES.map((stage, idx) => {
              const active = progress >= (idx + 0.35) / STAGES.length;
              return (
                <li
                  key={stage.title}
                  className={cn(
                    "relative rounded-2xl border p-5 transition-colors duration-300 lg:mt-12 lg:p-5",
                    active
                      ? "border-[#65D9E8]/35 bg-[#171B26]/75"
                      : "border-[#E8EAF0]/10 bg-white/[0.015]",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-5 -left-12 flex size-8 items-center justify-center rounded-full border-2 bg-[#080A0F] font-mono text-xs font-semibold transition-all duration-300 lg:-top-12 lg:left-0",
                      active
                        ? "scale-105 border-[#65D9E8] text-[#65D9E8] shadow-[0_0_18px_rgba(101,217,232,0.5)]"
                        : "scale-100 border-[#E8EAF0]/25 text-[#9CA3AF]",
                    )}
                  >
                    {stage.code}
                  </span>

                  <h3
                    className={cn(
                      "font-mono text-sm font-semibold tracking-[0.14em] transition-colors duration-300",
                      active ? "text-white" : "text-[#B4BAC6]",
                    )}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C7CDD8]">{stage.detail}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
