import type { Metadata } from "next";
import { DirectToEngineer } from "@/components/about/DirectToEngineer";
import { PageHeader } from "@/components/layout/PageHeader";
import { DetailVisual } from "@/components/sections/About";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Process } from "@/components/sections/Process";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { mindset, principles } from "@/data/company";
import { createMetadata } from "@/lib/metadata";
import { pad } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "We build useful digital products with attention to detail — simple experiences, continuously improved.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Studio Identity"
        title={
          <>
            We build useful digital products with{" "}
            <span className="text-[#65D9E8]">attention to detail.</span>
          </>
        }
        description="GR Studio Creator is an independent software and digital product studio led by Founder & Lead Engineer Govind Rajput. We build and ship our own Google Play applications alongside production mobile and web systems for clients."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Founder &amp; Lead Engineer</p>
            <p className="mt-1 font-display text-xl font-bold text-white">Govind Rajput</p>
            <p className="mt-1 font-mono text-[11px] text-[#E8EAF0]/60">Independent Software Studio</p>
          </div>
        }
      />

      {/* Philosophy & Craft */}
      <section aria-labelledby="philosophy-title" className="bg-[#080A0F] py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
                01 // Philosophy
              </p>
              <h2
                id="philosophy-title"
                className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
              >
                Built With Curiosity. Designed With Care.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#E8EAF0]/75 sm:text-lg">
                Good products feel obvious in hindsight. Getting there takes curiosity about how people work and care
                for the details they may never consciously notice.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {principles.map((principle, index) => (
                <Reveal as="li" key={principle.title} delay={(index % 2) * 80}>
                  <div className="h-full rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 transition-colors duration-200 hover:border-[#555BFF]/45 hover:bg-[#171B26]">
                    <span className="font-mono text-[11px] text-[#65D9E8]">{pad(index + 1)}</span>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-[#E8EAF0]">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/70">{principle.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal>
            <DetailVisual className="mx-auto max-w-[500px]" />
          </Reveal>
        </Container>
      </section>

      {/* How we work */}
      <Process eyebrow="02 // Process" title="How We Work" />

      {/* Product mindset */}
      <section aria-labelledby="mindset-title" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28">
        <Container>
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#A477FF]" />
              03 // Product Mindset
            </p>
            <h2
              id="mindset-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              What guides our decisions
            </h2>
          </Reveal>

          <ol className="mt-12 divide-y divide-[#E8EAF0]/10 border-y border-[#E8EAF0]/10">
            {mindset.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 60}
                className="group grid gap-3 py-8 sm:grid-cols-[80px_1fr_1.3fr] sm:gap-8 sm:py-10"
              >
                <span className="font-mono text-sm text-[#65D9E8] transition-colors group-hover:text-[#555BFF]">
                  {pad(index + 1)}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-[#E8EAF0]/75 sm:text-lg">{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-label="Builder difference and technology choices" className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-24">
        <Container>
          <DirectToEngineer />
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // Work With Us"
        title="LET'S MAKE SOMETHING USEFUL."
        description="Tell us what you're working on and how we can help engineer it."
      />
    </>
  );
}
