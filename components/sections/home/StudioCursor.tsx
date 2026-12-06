"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CursorMode = "default" | "cta" | "project";

/**
 * Lightweight desktop-only precision cursor indicator.
 * Never replaces the native cursor and disables completely on touch
 * devices or under prefers-reduced-motion.
 */
export function StudioCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !isDesktopPointer) return;

    const enableRaf = window.requestAnimationFrame(() => setEnabled(true));

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentMode: CursorMode = "default";

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const hit = target?.closest<HTMLElement>("[data-cursor]");
      const nextMode = (hit?.dataset.cursor as CursorMode | undefined) ?? "default";
      if (nextMode !== currentMode) {
        currentMode = nextMode;
        setMode(nextMode);
      }

      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(enableRaf);
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[70] flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 ease-out",
        !visible && "opacity-0",
        visible && mode === "default" && "size-7 border-[#65D9E8]/35 bg-transparent opacity-100",
        visible && mode === "cta" && "size-11 border-[#555BFF]/80 bg-[#555BFF]/12 opacity-100",
        visible && mode === "project" && "h-7 w-14 border-[#65D9E8]/60 bg-[#080A0F]/85 opacity-100",
      )}
    >
      {mode === "project" && (
        <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-[#65D9E8] uppercase">View</span>
      )}
    </div>
  );
}
