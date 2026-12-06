import { HeroCanvas } from "@/components/sections/home/HeroCanvas";
import { ObsidianPrismStage } from "@/components/sections/home/ObsidianPrismStage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function BeyondHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#080A0F] py-10 sm:py-16 lg:py-20"
    >
      {/* Interactive multi-depth particle universe */}
      <HeroCanvas />
      {/* Subtle atmospheric depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_65%_at_74%_46%,rgba(85,91,255,0.14),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(164,119,255,0.08),transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 w-full">
        <div className="grid items-center gap-8 lg:grid-cols-[1.14fr_0.86fr] lg:gap-12">
          {/* Left: Editorial Typography & CTAs */}
          <div className="order-2 min-w-0 max-w-2xl lg:order-1">
            <div className="kinetic-mask inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
              <span className="size-1.5 rounded-full bg-[#555BFF] shadow-[0_0_12px_#555BFF]" />
              <span>GR // Beyond The Interface</span>
            </div>

            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.15rem,5.2vw,4.85rem)] leading-[0.96] font-extrabold tracking-[-0.04em] text-[#E8EAF0]"
            >
              <span className="kinetic-mask block [animation-delay:240ms]">WE TURN</span>
              <span className="kinetic-mask block [animation-delay:310ms]">AMBITIOUS IDEAS</span>
              <span className="kinetic-mask block [animation-delay:380ms]">INTO DIGITAL</span>
              <span className="kinetic-mask block text-white [animation-delay:450ms]">REALITY.</span>
            </h1>

            <p className="kinetic-mask mt-6 max-w-xl text-[15px] leading-relaxed text-[#E8EAF0]/75 [animation-delay:560ms] sm:text-lg">
              Independent digital studio crafting intelligent software, meaningful products, and next-generation
              digital experiences.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 animate-[rise_0.6s_var(--ease-soft)_both] [animation-delay:640ms] sm:flex-row sm:items-center">
              <Button
                href="#selected-worlds"
                size="lg"
                arrow
                data-cursor="cta"
                className="sheen bg-[#555BFF] bg-none shadow-[0_0_28px_rgba(85,91,255,0.45)] hover:bg-[#6469ff] hover:shadow-[0_0_36px_rgba(85,91,255,0.65)] active:scale-[0.98]"
              >
                Explore Our Work
              </Button>
              <Button
                href="/contact"
                size="lg"
                variant="secondary"
                data-cursor="cta"
                className="border-[#E8EAF0]/20 bg-white/[0.03] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.07] active:scale-[0.98]"
              >
                Start a Project
              </Button>
            </div>
          </div>

          {/* Right (Top on Mobile): Obsidian Prism Object */}
          <div className="order-1 lg:order-2">
            <ObsidianPrismStage />
          </div>
        </div>

        {/* Refined Scroll Indicator */}
        <div className="mt-10 flex justify-center lg:mt-14">
          <a
            href="#studio-statement"
            aria-label="Scroll to Studio Statement"
            className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#E8EAF0]/55 uppercase transition-colors hover:text-[#65D9E8]"
          >
            <span>Scroll</span>
            <span aria-hidden className="relative block h-7 w-px overflow-hidden bg-[#E8EAF0]/15">
              <span className="scroll-drop absolute top-0 left-0 block h-2.5 w-px bg-[#65D9E8]" />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
