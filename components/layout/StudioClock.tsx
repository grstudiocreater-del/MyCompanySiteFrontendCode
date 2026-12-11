"use client";

import { useEffect, useState } from "react";

function formatIST() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

/**
 * Displays live studio time in IST alongside project availability.
 */
export function StudioClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(formatIST());
    const id = setInterval(() => setTime(formatIST()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
        <span className="size-2 rounded-full bg-emerald-400" />
        Available for New Projects
      </div>
      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-zinc-300">
        <span className="text-[#65D9E8]">IST</span>
        <span>{time || "--:--"}</span>
      </div>
    </div>
  );
}
