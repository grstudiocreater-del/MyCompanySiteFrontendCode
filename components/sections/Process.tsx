import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/company";
import { pad } from "@/lib/utils";

/**
 * Obsidian Prism 4-step engineering process timeline.
 * Used on /services and /about (homepage uses EngineeringProcess).
 */
export function Process({ title = "How We Work", eyebrow = "GR // Process" }: { title?: string; eyebrow?: string }) {
  return (
    <section aria-labelledby="process-title" className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
            {eyebrow}
          </p>
          <h2
            id="process-title"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
          >
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#E8EAF0]/70 sm:text-lg">
            Four simple steps, repeated in small loops.
          </p>
        </Reveal>

        {/* Animated connector line + 4 steps */}
        <Reveal variant="line" className="relative mt-14">
          <div
            aria-hidden
            className="reveal-line absolute top-2 bottom-2 left-[21px] w-px origin-top bg-gradient-to-b from-[#555BFF]/60 via-[#65D9E8]/40 to-transparent lg:top-[21px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:origin-left lg:bg-gradient-to-r"
          />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={140 + index * 110}
                duration={500}
                className="group relative pl-16 lg:pt-16 lg:pl-0"
              >
                <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-2xl border border-[#555BFF]/40 bg-[#171B26] font-mono text-sm font-bold text-[#65D9E8] shadow-[0_0_20px_rgba(85,91,255,0.18)] transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-soft group-hover:scale-110 group-hover:border-[#65D9E8] group-hover:bg-[#555BFF] group-hover:text-white group-hover:shadow-[0_0_28px_rgba(85,91,255,0.45)]">
                  {pad(index + 1)}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0] transition-colors duration-200 group-hover:text-[#65D9E8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-[15px] leading-relaxed text-[#E8EAF0]/70">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
