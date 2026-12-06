"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

type AdSlotProps = {
  /** AdSense ad unit slot ID (data-ad-slot). Renders nothing if omitted. */
  slotId?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
};

const ADSENSE_CLIENT = "ca-pub-7564528528297531";

/**
 * Obsidian Prism-framed Google AdSense display unit.
 * Blends into #080A0F / #171B26 surfaces with a subtle Sponsored label.
 */
export function AdSlot({ slotId, format = "auto", className }: AdSlotProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!slotId || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // Ignore ad-blocker or duplicate-push errors
    }
  }, [slotId]);

  if (!slotId) return null;

  return (
    <aside aria-label="Sponsored advertisement" className={cn("bg-[#080A0F] py-6", className)}>
      <Container>
        <div className="overflow-hidden rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/70 p-4 backdrop-blur-md">
          <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-[#E8EAF0]/45 uppercase">
            Sponsored
          </p>
          <ins
            className="adsbygoogle block min-h-[90px] w-full"
            style={{ display: "block" }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        </div>
      </Container>
    </aside>
  );
}
