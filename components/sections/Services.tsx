import { ServicesExplorer } from "@/components/sections/home/ServicesExplorer";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0d0f17] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-cyan-300 uppercase">
              02 — Capabilities
            </p>
            <h2
              id="services-title"
              className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl"
            >
              Engineering Disciplines
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Select a discipline to inspect deliverables across mobile apps, web platforms, APIs, and ongoing care.
            </p>
          </div>
          <Button href="/services" variant="secondary" arrow className="self-start md:self-auto">
            All services
          </Button>
        </Reveal>

        <ServicesExplorer services={services} />
      </Container>
    </section>
  );
}
