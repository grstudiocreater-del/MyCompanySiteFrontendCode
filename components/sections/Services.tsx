import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { stretchedLink } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#09090b] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="services-title"
              className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Software &amp; Product Engineering Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              End-to-end development across Android, cross-platform mobile, web applications, backend APIs, and
              long-term maintenance.
            </p>
          </div>
          <Button href="/services" variant="secondary" arrow className="self-start md:self-auto">
            Explore all services
          </Button>
        </Reveal>

        {/* Architectural hairline grid */}
        <ul className="mt-12 grid border-t border-white/[0.08] sm:grid-cols-2 sm:border-l lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              as="li"
              key={service.id}
              delay={(index % 3) * 50}
              className="group relative flex flex-col border-b border-white/[0.08] py-7 transition-colors hover:bg-white/[0.02] sm:border-r sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-10 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-indigo-400 transition-colors group-hover:border-indigo-400/40 group-hover:bg-indigo-500/15">
                  <Icon name={service.icon} size={20} />
                </span>
                <Icon
                  name="arrow-up-right"
                  size={16}
                  className="text-zinc-500 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300"
                />
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-indigo-300">
                <Link href={`/services#${service.id}`} className={stretchedLink()}>
                  {service.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-400">{service.description}</p>

              {service.included && service.included.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {service.included.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-xs text-zinc-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
