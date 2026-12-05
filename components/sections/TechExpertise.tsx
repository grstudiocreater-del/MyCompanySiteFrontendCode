import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const stackGroups = [
  {
    label: "Mobile & Native Android",
    description: "Declarative native Android and cross-platform mobile apps engineered for smooth performance.",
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
    label: "Web & Cloud Platforms",
    description: "Fast, accessible web applications and maintainable backend APIs deployed at the edge.",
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
    label: "Real-Time & On-Device AI",
    description: "Low-latency dispatch, live telemetry, media streaming, and private offline neural models.",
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
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0c0c10] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <h2
            id="expertise-title"
            className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Technology Expertise
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every technology below is backed by shipped Google Play releases or production client systems.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {stackGroups.map((group, index) => (
            <Reveal
              key={group.label}
              delay={index * 60}
              className="flex flex-col border-t border-indigo-400/40 pt-6"
            >
              <h3 className="font-display text-xl font-semibold text-white">{group.label}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{group.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200"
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
