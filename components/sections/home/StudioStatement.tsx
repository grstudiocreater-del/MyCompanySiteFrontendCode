"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const WORDS = [
  { label: "IDEAS.", accent: "solid" },
  { label: "ENGINEERING.", accent: "outline" },
  { label: "IMPACT.", accent: "cyan" },
] as const;

export function StudioStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setActiveIndex(2));
      return () => window.cancelAnimationFrame(raf);
    }

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / (rect.height * 0.65)));
      if (progress > 0.65) setActiveIndex(2);
      else if (progress > 0.3) setActiveIndex(1);
      else setActiveIndex(0);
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
      id="studio-statement"
      ref={sectionRef}
      aria-labelledby="studio-statement-heading"
      className="relative border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
          02 // Studio Statement
        </p>

        <h2 id="studio-statement-heading" className="sr-only">
          Ideas. Engineering. Impact.
        </h2>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="flex flex-col gap-1 sm:gap-2" aria-hidden>
            {WORDS.map((word, idx) => {
              const lit = idx <= activeIndex;
              return (
                <span
                  key={word.label}
                  data-reveal=""
                  style={
                    {
                      "--reveal-delay": `${idx * 130}ms`,
                      transform: lit ? "translateX(0px)" : `translateX(${idx === 1 ? "8px" : "-6px"})`,
                    } as React.CSSProperties
                  }
                  className={cn(
                    "font-display text-[clamp(1.95rem,7.8vw,6.75rem)] leading-[0.92] font-extrabold tracking-[-0.045em] transition-all duration-700 ease-soft select-none",
                    word.accent === "cyan"
                      ? lit
                        ? "text-[#65D9E8]"
                        : "text-[#E8EAF0]/20"
                      : word.accent === "outline"
                        ? lit
                          ? "text-[#E8EAF0]"
                          : "text-transparent [-webkit-text-stroke:1.5px_rgba(232,234,240,0.32)]"
                        : lit
                          ? "text-[#E8EAF0]"
                          : "text-[#E8EAF0]/30",
                  )}
                >
                  {word.label}
                </span>
              );
            })}
          </div>

          <Reveal delay={240} className="space-y-5 lg:pb-3">
            <p className="text-base leading-relaxed text-[#E8EAF0]/80 sm:text-lg">
              Led by Founder &amp; Lead Engineer <strong className="font-semibold text-white">Govind Rajput</strong>,
              GR Studio Creator builds both owned Google Play applications and production client systems—combining
              editorial clarity with dependable software architecture.
            </p>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              No bloated agencies, no decorative noise. We scope the core problem, craft tactile interfaces, and ship
              maintainable code built to endure.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#65D9E8] uppercase transition-colors hover:text-white"
            >
              <span>About the studio</span>
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
