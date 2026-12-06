import { HeroAppStage } from "@/components/sections/home/HeroAppStage";
import { HeroCanvas } from "@/components/sections/home/HeroCanvas";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { products } from "@/data/products";
import { primaryCta } from "@/data/navigation";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#070913] py-14 sm:py-20 lg:py-24"
    >
      {/* Interactive ambient constellation */}
      <HeroCanvas />

      {/* Restrained studio atmospheric lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-36 left-1/3 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,59,245,0.22),rgba(34,211,238,0.08)_48%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12),transparent_70%)] blur-3xl"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        {/* Left: Oversized Kinetic Typography & CTAs */}
        <div className="min-w-0 max-w-2xl">
          <div className="kinetic-mask inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-cyan-300">
            <span className="size-1.5 rounded-full bg-[#f97316]" />
            <span>GR Studio Creator • Independent Software Foundry</span>
          </div>

          <h1
            id="hero-title"
            className="mt-5 font-display text-[clamp(2.55rem,5.6vw,5.15rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-white"
          >
            <span className="kinetic-mask block [animation-delay:60ms]">Software built</span>
            <span className="kinetic-mask block [animation-delay:150ms]">to ship &amp; endure.</span>
          </h1>

          <p className="kinetic-mask mt-6 max-w-xl text-base leading-relaxed text-zinc-300 [animation-delay:220ms] sm:text-lg">
            We design and engineer native Android applications, responsive web platforms, and custom digital
            products—backed by live Google Play releases and production client systems.
          </p>

          <div className="kinetic-mask mt-9 flex flex-col gap-3.5 [animation-delay:290ms] sm:flex-row sm:items-center">
            <Button href="/products" size="lg" arrow>
              Explore Applications
            </Button>
            <Button href={primaryCta.href} size="lg" variant="secondary">
              Start a Project
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-5 border-t border-white/[0.1] pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">Owned Releases</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">4 Google Play Apps</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">Core Craft</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">Android, Web &amp; APIs</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">Leadership</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">Govind Rajput</dd>
            </div>
          </dl>
        </div>

        {/* Right: Interactive 4-App Product Stage */}
        <HeroAppStage apps={products.slice(0, 4)} />
      </Container>
    </section>
  );
}
