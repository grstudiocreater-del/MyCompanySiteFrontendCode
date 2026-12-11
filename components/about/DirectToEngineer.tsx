import { Icon } from "@/components/ui/Icon";

const comparisons = [
  {
    topic: "Who You Talk To",
    gr: "Direct access to Founder & Lead Engineer Govind Rajput — the person writing your code.",
    agency: "Account managers and sales reps relaying messages across layers.",
  },
  {
    topic: "Proof of Execution",
    gr: "Live Google Play apps (KidLearn, Lumora, TalkBridge) and production dispatch systems.",
    agency: "Slide decks and generic portfolio templates.",
  },
  {
    topic: "Architecture & Speed",
    gr: "Lean native Kotlin, React Native, or Next.js on Cloudflare edge — fast and maintainable.",
    agency: "Over-engineered stacks or bloated no-code wrappers that lock you in.",
  },
  {
    topic: "Pricing & Scope",
    gr: "Clear milestones, transparent scope builder, and zero agency overhead.",
    agency: "Opaque retainers and unexpected change-order markups.",
  },
] as const;

const stackChoices = [
  {
    name: "Kotlin & Jetpack Compose",
    tag: "Native Android",
    when: "Hardware telemetry, Play Billing, offline-first apps, and 60fps native UI.",
    why: "Zero bridge overhead, strict type safety, and direct access to Android system APIs.",
  },
  {
    name: "React Native + Socket.IO",
    tag: "Cross-Platform",
    when: "Two-sided marketplaces, live GPS dispatch, and simultaneous iOS + Android launches.",
    why: "Shared TypeScript business logic with native map & WebSocket performance.",
  },
  {
    name: "On-Device AI (Whisper)",
    tag: "Edge Privacy",
    when: "Speech recognition and translation that must work offline with zero cloud costs.",
    why: "Instant local inference, full user privacy, and no recurring per-minute API bills.",
  },
  {
    name: "Next.js 16 & Cloudflare Workers",
    tag: "Web & APIs",
    when: "High-speed marketing sites, SaaS dashboards, and globally distributed APIs.",
    why: "Sub-50ms edge responses worldwide with minimal infrastructure overhead.",
  },
] as const;

/**
 * Highlights GR Studio Creator's builder-first, direct-to-engineer model and stack choices.
 */
export function DirectToEngineer() {
  return (
    <div className="space-y-16">
      {/* Direct-to-Engineer Comparison */}
      <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8 lg:p-10">
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
          Builder-First Difference
        </p>
        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl">
          GR Studio Creator vs. Typical Agencies
        </h3>

        <div className="mt-8 grid gap-4">
          {comparisons.map((row) => (
            <div
              key={row.topic}
              className="grid gap-4 rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-5 md:grid-cols-[0.75fr_1.15fr_1fr] md:items-center"
            >
              <p className="font-mono text-xs font-semibold tracking-wider text-[#E8EAF0]/75 uppercase">
                {row.topic}
              </p>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#555BFF]/25 text-[#65D9E8]">
                  <Icon name="check" size={12} strokeWidth={2.6} />
                </span>
                <p className="text-sm leading-relaxed text-white">{row.gr}</p>
              </div>
              <div className="flex items-start gap-2.5 text-[#E8EAF0]/55">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/[0.05] text-xs">
                  —
                </span>
                <p className="text-sm leading-relaxed">{row.agency}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why We Pick This Stack */}
      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-[#A477FF]" />
          Architecture Matrix
        </p>
        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl">
          Why we pick each technology
        </h3>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {stackChoices.map((item) => (
            <article
              key={item.name}
              className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/75 p-6 transition-colors hover:border-[#555BFF]/45"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-[#E8EAF0]">{item.name}</h4>
                <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-0.5 font-mono text-[11px] text-[#65D9E8] uppercase">
                  {item.tag}
                </span>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/50 uppercase">Best Used For</dt>
                  <dd className="mt-0.5 text-[#E8EAF0]/80">{item.when}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/50 uppercase">Why It Wins</dt>
                  <dd className="mt-0.5 text-[#E8EAF0]/70">{item.why}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
