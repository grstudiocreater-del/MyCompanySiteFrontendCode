import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/company";
import { pad } from "@/lib/utils";

export function HomeProcess() {
  return (
    <section
      id="process"
      aria-labelledby="home-process-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#070913] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-indigo-300 uppercase">
            06 — How We Work
          </p>
          <h2
            id="home-process-title"
            className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl"
          >
            Development Process
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Four focused steps, repeated in small reviewable loops from discovery through post-launch refinement.
          </p>
        </Reveal>

        <Reveal variant="line" className="relative mt-14">
          <div
            aria-hidden
            className="reveal-line absolute top-2 bottom-2 left-[21px] w-px origin-top bg-white/15 lg:top-[21px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:origin-left"
          />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={120 + index * 100}
                duration={500}
                className="group relative pl-16 lg:pt-16 lg:pl-0"
              >
                <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-2xl border border-indigo-400/40 bg-[#0d101d] font-mono text-sm font-bold text-cyan-300 transition-colors duration-300 group-hover:border-cyan-300 group-hover:bg-[#3b3bf5] group-hover:text-white">
                  {pad(index + 1)}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="mt-2.5 max-w-xs text-[15px] leading-relaxed text-zinc-400">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
