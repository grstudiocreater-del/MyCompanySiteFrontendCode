"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Lightweight interactive Obsidian Prism stage.
 * Uses a pre-rendered raster prism paired with SVG coordinate arcs
 * and pointer-responsive CSS lighting on hover-capable devices.
 */
export function ObsidianPrismStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !canHover) return;

    let frame = 0;
    let targetX = 0.5;
    let targetY = 0.5;

    const commit = () => {
      frame = 0;
      const dx = (targetX - 0.5) * 2;
      const dy = (targetY - 0.5) * 2;
      el.style.setProperty("--mx", `${(targetX * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(targetY * 100).toFixed(1)}%`);
      el.style.setProperty("--rx", `${(-dy * 4).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(dx * 4).toFixed(2)}deg`);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      if (!frame) frame = window.requestAnimationFrame(commit);
    };

    const onLeave = () => {
      targetX = 0.5;
      targetY = 0.5;
      if (!frame) frame = window.requestAnimationFrame(commit);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      style={
        {
          "--mx": "55%",
          "--my": "45%",
          "--rx": "0deg",
          "--ry": "0deg",
        } as React.CSSProperties
      }
      className="relative mx-auto flex aspect-square w-full max-w-[230px] items-center justify-center sm:max-w-[360px] lg:max-w-[500px]"
    >
      {/* Atmospheric backlight behind prism */}
      <div
        aria-hidden
        className="prism-glow-breathe pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(85,91,255,0.24),rgba(101,217,232,0.1)_46%,transparent_72%)] blur-2xl"
      />

      {/* Pointer-responsive specular highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle 240px at var(--mx) var(--my), rgba(101, 217, 232, 0.22), rgba(85, 91, 255, 0.11) 46%, transparent 74%)",
        }}
      />

      {/* Hairline SVG coordinate reticles */}
      <svg
        aria-hidden
        viewBox="0 0 500 500"
        className="orbital-emerge pointer-events-none absolute inset-0 size-full text-[#E8EAF0]"
      >
        <circle
          cx="250"
          cy="250"
          r="214"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 9"
          className="orbit-slow origin-center"
        />
        <circle
          cx="250"
          cy="250"
          r="176"
          fill="none"
          stroke="#65D9E8"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="44 120 12 90"
          className="orbit-reverse origin-center"
        />
        {/* Cardinal ticks */}
        <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
          <line x1="250" y1="18" x2="250" y2="34" />
          <line x1="250" y1="466" x2="250" y2="482" />
          <line x1="18" y1="250" x2="34" y2="250" />
          <line x1="466" y1="250" x2="482" y2="250" />
        </g>
      </svg>

      {/* Transparent Obsidian Monolith + 3D emergence + diagonal refraction sweep */}
      <div
        className="prism-emerge relative size-[82%]"
      >
        <div
          className="prism-levitate relative size-full overflow-hidden rounded-full transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: "perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))",
          }}
        >
          <Image
            src="/images/hero-obsidian-prism.png"
            alt="Abstract dark obsidian and smoked-glass 3D prism sculpture"
            width={720}
            height={720}
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 230px, (max-width: 1024px) 360px, 500px"
            className="size-full object-contain drop-shadow-[0_24px_48px_rgba(85,91,255,0.22)] select-none"
          />
          <div
            aria-hidden
            className="prism-refract pointer-events-none absolute inset-y-0 left-1/4 w-1/3 bg-gradient-to-r from-transparent via-[#65D9E8]/30 to-transparent blur-md"
          />
        </div>
      </div>
    </div>
  );
}
