import { Icon } from "@/components/ui/Icon";

const comparisons = [
  {
    topic: "Dedicated Engineering Team",
    gr: "Work directly with our lead engineer and specialist mobile, web, backend, and QA team — zero middlemen.",
    agency: "Account managers and sales reps relaying messages across disconnected layers.",
  },
  {
    topic: "Technology Freedom",
    gr: "Language-agnostic engineering — we choose the best stack for your product across Mobile, Web, Backend, Cloud & AI.",
    agency: "Forces every client into a single rigid template or one-size-fits-all CMS.",
  },
  {
    topic: "Proof of Execution",
    gr: "Live Google Play apps (KidLearn, Lumora, TalkBridge) and production multi-platform client systems.",
    agency: "Slide decks and generic portfolio mockups.",
  },
  {
    topic: "Pricing & Scope",
    gr: "Clear milestones, transparent scope builder, and zero agency overhead.",
    agency: "Opaque retainers and unexpected change-order markups.",
  },
] as const;

const stackCapabilities = [
  {
    name: "Mobile Engineering",
    tag: "iOS & Android",
    languages: ["Kotlin", "Java", "Swift", "Objective-C", "React Native", "Flutter", "Dart"],
    when: "Native Android/iOS apps, cross-platform consumer products, hardware telemetry, and Play/App Store launches.",
  },
  {
    name: "Web & Frontend",
    tag: "Modern Web",
    languages: ["TypeScript", "JavaScript", "React", "Next.js", "Angular", "Vue", "HTML5 / CSS3", "Tailwind CSS"],
    when: "SaaS dashboards, high-speed web apps, e-commerce platforms, and responsive enterprise portals.",
  },
  {
    name: "Backend & APIs",
    tag: "Scalable Systems",
    languages: ["Node.js", "Python", "Go", "Java (Spring Boot)", "C# / .NET", "PHP / Laravel", "Rust", "Ruby"],
    when: "REST & GraphQL APIs, real-time WebSockets, microservices, payment integrations, and legacy modernization.",
  },
  {
    name: "Data, AI & Cloud",
    tag: "Infrastructure",
    languages: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase", "AWS / GCP", "Cloudflare", "Docker"],
    when: "Cloud-native deployments, CI/CD pipelines, on-device & cloud AI/ML workflows, and high-availability data.",
  },
] as const;

/**
 * Highlights GR Studio Creator's engineering team model and full-spectrum technology capabilities.
 */
export function DirectToEngineer() {
  return (
    <div className="space-y-16">
      {/* Direct-to-Engineer Comparison */}
      <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8 lg:p-10">
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
          Engineering-First Software Company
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

      {/* Full-Spectrum Technology Capabilities */}
      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-[#A477FF]" />
          Full-Spectrum Engineering Team
        </p>
        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl">
          Every language and stack your product needs
        </h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E8EAF0]/70">
          We never force your project into a single language. Our engineering team builds across mobile, web, backend, cloud, and AI ecosystems based on what fits your product best.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {stackCapabilities.map((item) => (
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

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F]/80 px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]/85"
                  >
                    {lang}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#E8EAF0]/70">{item.when}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
