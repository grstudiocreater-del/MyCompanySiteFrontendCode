import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { clientProjects, getClientProject } from "@/data/clientProjects";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";
import { pad } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return clientProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) return { title: "Case study not found" };

  return createMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) notFound();

  const related = clientProjects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const similarHref = `/contact?subject=${encodeURIComponent(`Similar Build Inquiry (${project.title})`)}&message=${encodeURIComponent(
    `Hi ${brand.shortName},\n\nI reviewed the "${project.title}" case study (${project.subtitle}) and would like to discuss building something similar.\n\nProject details:`,
  )}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: brand.website },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${brand.website}/portfolio` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${brand.website}/portfolio/${project.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader
        eyebrow={`Case Study // ${project.platforms.join(" · ")}`}
        title={project.title}
        description={project.summary}
        aside={
          <div className="rounded-2xl border border-[#A477FF]/25 bg-[#171B26]/80 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#A477FF] uppercase">Attribution</p>
            <p className="mt-1 font-display text-base font-bold text-white">{project.role}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#E8EAF0]/65">{project.companyContext}</p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={similarHref}
            className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff]"
          >
            <span>Build Something Similar</span>
            <Icon name="arrow-right" size={16} />
          </Link>
          <a
            href={project.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
          >
            <span>External Portfolio</span>
            <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </PageHeader>

      <article className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-12">
          {/* Ownership Transparency Banner */}
          <div className="rounded-2xl border border-[#A477FF]/25 bg-[#171B26]/75 p-5 text-sm leading-relaxed text-[#E8EAF0]/75">
            <strong className="font-semibold text-white">IP &amp; Attribution Notice:</strong> {project.companyContext}. This project is owned by its respective client organization and is presented here strictly as an engineering case study.
          </div>

          {/* Overview / Problem / Requirements / Architecture */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">01 // Problem Statement</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#E8EAF0]">Challenge &amp; Context</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/75 sm:text-base">
                {project.problemStatement ?? "Detailed problem statement pending client authorization."}
              </p>

              <h3 className="mt-6 font-mono text-xs tracking-wider text-[#E8EAF0]/60 uppercase">Client Requirements</h3>
              <ul className="mt-3 space-y-2">
                {(project.clientRequirements ?? ["Pending verified client requirement details."]).map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-[#E8EAF0]/80">
                    <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">02 // Solution Architecture</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#E8EAF0]">Engineering Approach</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/75 sm:text-base">
                {project.solutionArchitecture ?? "Architecture overview pending verified documentation."}
              </p>

              <h3 className="mt-6 font-mono text-xs tracking-wider text-[#E8EAF0]/60 uppercase">Technologies Used</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-3 py-1 font-mono text-xs text-[#E8EAF0]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Engineering Contributions & Challenges */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">03 // Key Contributions</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#E8EAF0]">What Was Engineered</h2>
              <ul className="mt-5 space-y-3">
                {project.keyContributions.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#E8EAF0]/80">
                    <span className="mt-0.5 rounded-md border border-[#555BFF]/35 bg-[#555BFF]/15 px-2 py-0.5 font-mono text-[11px] text-[#65D9E8]">
                      {pad(idx + 1)}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">04 // Challenges &amp; Outcomes</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#E8EAF0]">Technical Challenges</h2>
              <ul className="mt-5 space-y-2.5">
                {(project.challenges ?? ["Technical challenge notes pending client review."]).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E8EAF0]/80">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A477FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4">
                <p className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/55 uppercase">Verified Project Status</p>
                <p className="mt-1 text-sm font-medium text-[#E8EAF0]">{project.statusText}</p>
                <p className="mt-1 text-xs text-[#E8EAF0]/55">
                  Client-specific business metrics are omitted unless explicitly authorized for publication.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Related Case Studies */}
          <div className="border-t border-[#E8EAF0]/10 pt-12">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[#E8EAF0]">Related Case Studies</h2>
              <Link href="/portfolio" className="font-mono text-xs text-[#65D9E8] hover:text-white">
                All Portfolio →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="group rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-5 transition-colors hover:border-[#A477FF]/50"
                >
                  <p className="font-mono text-[11px] text-[#A477FF] uppercase">{item.platforms.join(" · ")}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#E8EAF0] group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E8EAF0]/65">{item.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>

      <InnerClosingCta
        eyebrow="GR // Similar Architecture"
        title="NEED A SYSTEM LIKE THIS?"
        description="Tell us about your mobile, web, or real-time backend requirements."
      />
    </>
  );
}
