import type { Metadata } from "next";
import { QuickCallbackForm } from "@/components/contact/QuickCallbackForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Process } from "@/components/sections/Process";
import { EngagementPackages } from "@/components/services/EngagementPackages";
import { MaintenancePlans } from "@/components/services/MaintenancePlans";
import { ProjectEstimator } from "@/components/services/ProjectEstimator";
import { ServiceDiagram } from "@/components/services/ServiceDiagram";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description:
    "Mobile and web application development, backend and API development, UI/UX implementation, product maintenance and technical support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Engineering Capabilities"
        title="What We Can Build Together."
        description="From the first sketch to long after launch, we help make products that are useful, reliable and pleasant to use."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Core Disciplines</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              {String(services.length).padStart(2, "0")} End-to-End Services
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            href="/contact"
            arrow
            className="sheen bg-[#555BFF] bg-none shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
          >
            Start a conversation
          </Button>
          <Button
            href="/project-estimator"
            variant="secondary"
            className="border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
          >
            Budget Estimator
          </Button>
          <div className="flex flex-wrap gap-1.5">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-9 items-center rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/70 px-3 py-1 font-mono text-[11px] text-[#E8EAF0]/75 transition-colors hover:border-[#65D9E8]/50 hover:text-[#65D9E8]"
              >
                {service.number}
              </a>
            ))}
          </div>
        </div>
      </PageHeader>

      <section aria-label="All services" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <ul className="space-y-6">
            {services.map((service, index) => (
              <Reveal as="li" key={service.id} delay={(index % 2) * 70}>
                <article
                  id={service.id}
                  className="group scroll-mt-24 rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-[#555BFF]/50 hover:bg-[#171B26] sm:p-8 lg:p-10"
                >
                  <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr_0.9fr] lg:gap-10">
                    {/* Left: Identity & Description */}
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid size-11 place-items-center rounded-2xl border border-[#555BFF]/35 bg-[#555BFF]/15 text-[#65D9E8] transition-colors duration-300 group-hover:border-[#65D9E8]/60 group-hover:bg-[#555BFF] group-hover:text-white">
                          <Icon name={service.icon} size={20} />
                        </span>
                        <span className="font-mono text-xs tracking-wider text-[#65D9E8] uppercase">
                          Service // {service.number}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-[#E8EAF0] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#E8EAF0]/75 sm:text-[17px]">
                        {service.description}
                      </p>
                    </div>

                    {/* Middle: Included Deliverables */}
                    <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/65 p-5 sm:p-6">
                      <h3 className="font-mono text-[11px] tracking-[0.16em] text-[#A477FF] uppercase">
                        What&apos;s Included
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {(service.included ?? []).map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E8EAF0]/85">
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#555BFF]/20 text-[#65D9E8]">
                              <Icon name="check" size={11} strokeWidth={2.6} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right: Animated Technical Diagram */}
                    <div className="overflow-hidden rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-2">
                      <ServiceDiagram serviceId={service.id} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Engagement Packages */}
      <section aria-labelledby="packages-title" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-24">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#A477FF]" />
              Engagement Models
            </p>
            <h2
              id="packages-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
            >
              Flexible ways to work together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8EAF0]/70">
              Start with a focused MVP sprint, commission a full product build, or keep senior engineering capacity on retainer.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <EngagementPackages />
          </Reveal>
          <Reveal className="mt-12">
            <QuickCallbackForm source="Services Page" />
          </Reveal>
        </Container>
      </section>

      {/* Interactive Project Scope Builder */}
      <section
        id="estimator"
        aria-labelledby="estimator-title"
        className="scroll-mt-20 border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-24"
      >
        <Container>
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              Interactive Scope Builder
            </p>
            <h2
              id="estimator-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
            >
              Outline your project in 30 seconds
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8EAF0]/70">
              Choose your platform, required capabilities, and timeline to generate a clear technical scope you can send straight to us.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <ProjectEstimator />
          </Reveal>
        </Container>
      </section>

      {/* Maintenance & Support Plans */}
      <section
        id="maintenance"
        aria-labelledby="maintenance-title"
        className="scroll-mt-20 border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-24"
      >
        <Container>
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              Post-Launch Care
            </p>
            <h2
              id="maintenance-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
            >
              Maintenance &amp; Support Plans
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8EAF0]/70">
              Configurable post-launch care tailored to your product&apos;s traffic, release cadence, and engineering needs.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <MaintenancePlans />
          </Reveal>
        </Container>
      </section>

      <Process />

      <InnerClosingCta
        eyebrow="GR // Start Building"
        title="READY TO ENGINEER YOUR NEXT PRODUCT?"
        description="Tell us about your mobile app, web platform, or backend API requirements."
      />
    </>
  );
}
