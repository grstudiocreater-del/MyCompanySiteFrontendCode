import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { clientProjects } from "@/data/clientProjects";

export function HomePortfolio() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0c0c10] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="portfolio-title"
              className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Client Portfolio &amp; Case Studies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Production mobile and real-time platforms engineered by our founder during professional employment and
              client engagements.
            </p>
          </div>
          <Button href="/portfolio" variant="secondary" arrow className="self-start lg:self-auto">
            Full engineering portfolio
          </Button>
        </Reveal>

        {/* Explicit IP Attribution Notice */}
        <Reveal delay={60}>
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111117] px-5 py-4 text-sm leading-relaxed text-zinc-400">
            <strong className="font-semibold text-zinc-200">Ownership Notice:</strong> The case studies below were
            architected and built by our founder while employed at external technology firms and client organizations
            (such as Paras Technologies). They are presented as engineering credentials and remain the intellectual
            property of their respective organizations.
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {clientProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#111117] p-6 transition-colors hover:border-violet-400/35 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                  <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-300">
                    Client / Employee Work
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{project.platforms.join(" • ")}</span>
                </div>

                <p className="mt-4 font-mono text-xs text-zinc-400">{project.companyContext}</p>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">{project.title}</h3>
                <p className="mt-1 text-sm font-medium text-indigo-300">{project.subtitle}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{project.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-5">
                  {project.keyContributions.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-2 text-xs">
                    <span className="font-mono text-zinc-400">{project.role}</span>
                    <a
                      href={project.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      View Case Study ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
