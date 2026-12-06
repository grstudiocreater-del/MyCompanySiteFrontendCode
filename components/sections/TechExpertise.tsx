import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const stackLayers = [
  {
    code: "L1",
    domain: "Mobile & Native Android",
    summary: "Declarative native Android and cross-platform mobile apps engineered for smooth performance.",
    accent: "text-cyan-300",
    items: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "React Native",
      "Hilt",
      "ExoPlayer",
      "Android TV",
      "Google Play Billing",
    ],
  },
  {
    code: "L2",
    domain: "Web & Cloud Platforms",
    summary: "Fast, accessible web applications and maintainable backend APIs deployed at the edge.",
    accent: "text-indigo-300",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
      "Redux Toolkit",
      "Cloudflare Workers",
    ],
  },
  {
    code: "L3",
    domain: "Real-Time & On-Device AI",
    summary: "Low-latency dispatch, live telemetry, media streaming, and private offline neural models.",
    accent: "text-[#fb923c]",
    items: [
      "Socket.IO",
      "WebRTC",
      "Firebase Realtime DB",
      "On-Device Whisper",
      "Google Maps SDK",
      "Offline Caching",
    ],
  },
] as const;

export function TechExpertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#070913] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
            03 — Technical Architecture
          </p>
          <h2
            id="expertise-title"
            className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl"
          >
            Stack Proven in Production
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every technology below is actively deployed across our Google Play releases and client engineering systems.
          </p>
        </Reveal>

        {/* Horizontal architectural stack layers */}
        <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {stackLayers.map((layer, index) => (
            <Reveal
              key={layer.code}
              delay={index * 70}
              className="grid gap-6 py-8 lg:grid-cols-[5rem_1.1fr_1.4fr] lg:items-center lg:gap-10 lg:py-10"
            >
              <span className={`font-mono text-sm font-bold ${layer.accent}`}>{layer.code}</span>

              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-white">{layer.domain}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{layer.summary}</p>
              </div>

              <ul className="flex flex-wrap gap-x-2.5 gap-y-2.5">
                {layer.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
