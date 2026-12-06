import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { clientProjects } from "@/data/clientProjects";

export function HomePortfolio() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0d0f17] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-cyan-300 uppercase">
              05 — Client Engineering
            </p>
            <h2
              id="portfolio-title"
              className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl"
            >
              Production Client Case Studies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Mobile and real-time platforms engineered by our founder during professional employment and client
              engagements.
            </p>
          </div>
          <Button href="/portfolio" variant="secondary" arrow className="self-start lg:self-auto">
            Full engineering portfolio
          </Button>
        </Reveal>

        {/* Explicit IP Attribution Notice */}
        <Reveal delay={60}>
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-zinc-300">
            <strong className="font-semibold text-white">Ownership Notice:</strong> The case studies below were
            architected and built by our founder while employed at external technology firms and client organizations
            (such as Paras Technologies). They are presented as engineering credentials and remain the intellectual
            property of their respective organizations.
          </div>
        </Reveal>

        {/* Editorial case-study rows */}
        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {clientProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 60}
              className="grid gap-8 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:py-12"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#fb923c]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-zinc-200">
                    Client / Employee Work
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{project.platforms.join(" • ")}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-base font-medium text-indigo-300">{project.subtitle}</p>
                <p className="mt-3 font-mono text-xs text-zinc-400">{project.companyContext}</p>

                <div className="mt-6">
                  <a
                    href={project.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08]"
                  >
                    View Case Study
                    <Icon name="arrow-up-right" size={14} />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <p className="text-base leading-relaxed text-zinc-300">{project.summary}</p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {project.keyContributions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs text-zinc-400">{project.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
