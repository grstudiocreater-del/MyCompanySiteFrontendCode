import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { clientProjects } from "@/data/clientProjects";
import { processSteps } from "@/data/company";
import { getTechnology, technologies } from "@/data/technologies";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";
import { pad } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return technologies.map((tech) => ({ slug: tech.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) return { title: "Technology not found" };

  return createMetadata({
    title: tech.name,
    description: tech.tagline,
    path: `/technologies/${tech.slug}`,
  });
}

export default async function TechnologyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tech = getTechnology(slug);
  if (!tech) notFound();

  const relevantProjects = clientProjects.filter((p) => tech.relevantProjectSlugs.includes(p.slug));
  const contactHref = `/contact?subject=${encodeURIComponent(`${tech.name} Inquiry`)}&message=${encodeURIComponent(
    `Hi ${brand.shortName} team,\n\nWe're looking for ${tech.name} engineering support.\n\nProject details:`,
  )}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: brand.website },
      { "@type": "ListItem", position: 2, name: "Services", item: `${brand.website}/services` },
      { "@type": "ListItem", position: 3, name: tech.name, item: `${brand.website}/technologies/${tech.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader
        eyebrow={`Technology // ${tech.eyebrow}`}
        title={tech.name}
        description={tech.overview}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={contactHref}
            className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
          >
            <span>Start a {tech.name.split(" ")[0]} Project</span>
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link
            href="/project-estimator"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
          >
            <span>Estimate Budget</span>
          </Link>
        </div>
      </PageHeader>

      <section className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-16">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">What We Build</p>
              <ul className="mt-4 space-y-3">
                {tech.whatWeBuild.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8EAF0]/80">
                    <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Business Use Cases</p>
              <ul className="mt-4 space-y-3">
                {tech.useCases.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8EAF0]/80">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A477FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Engineering Capabilities</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {tech.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-xl border border-[#E8EAF0]/12 bg-[#171B26] px-4 py-2 font-mono text-xs text-[#E8EAF0]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          {/* Relevant Projects */}
          {relevantProjects.length > 0 && (
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Relevant Case Studies</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {relevantProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/portfolio/${proj.slug}`}
                    className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5 transition-colors hover:border-[#A477FF]/50"
                  >
                    <h2 className="font-display text-lg font-bold text-[#E8EAF0]">{proj.title}</h2>
                    <p className="mt-1 text-xs text-[#A477FF]">{proj.subtitle}</p>
                    <p className="mt-2 text-sm text-[#E8EAF0]/70">{proj.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Process */}
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Delivery Process</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, idx) => (
                <div key={step.title} className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/70 p-5">
                  <span className="font-mono text-xs text-[#65D9E8]">{pad(idx + 1)}</span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#E8EAF0]">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8EAF0]/65">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">FAQ</p>
            <div className="mt-4">
              <Accordion items={tech.faqs} name={`tech-faq-${tech.slug}`} />
            </div>
          </div>
        </Container>
      </section>

      <InnerClosingCta
        eyebrow={`GR // ${tech.name}`}
        title="LET'S ENGINEER YOUR PRODUCT"
        description="Tell us about your requirements and our team will recommend the right architecture."
      />
    </>
  );
}
