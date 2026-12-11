import type { Metadata } from "next";
import { QuickCallbackForm } from "@/components/contact/QuickCallbackForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { ClientPortfolio } from "@/components/sections/ClientPortfolio";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { additionalEngineeringProjects, clientProjects } from "@/data/clientProjects";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Portfolio & Products",
  description:
    "Explore GR Studio Creator proprietary Play Store products and founder Govind Rajput's external client engineering portfolio.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Dual Portfolio Architecture"
        title="Studio Products &amp; Client Engineering."
        description="We believe in absolute transparency: explore our studio's proprietary consumer applications on Google Play alongside our founder's technical systems engineered for external client organizations."
        aside={
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <div>
              <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Studio IP</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {String(products.length).padStart(2, "0")} Apps
              </p>
            </div>
            <div className="border-l border-[#E8EAF0]/10 pl-3">
              <p className="font-mono text-[10px] tracking-wider text-[#A477FF] uppercase">Client Systems</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {String(clientProjects.length + additionalEngineeringProjects.length).padStart(2, "0")} Built
              </p>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#company-apps"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#65D9E8] uppercase transition-all hover:border-[#65D9E8] hover:bg-[#65D9E8]/20"
          >
            <span className="size-1.5 rounded-full bg-[#65D9E8]" />
            <span>01. Studio Proprietary Apps ({products.length})</span>
          </a>
          <a
            href="#portfolio"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#A477FF] uppercase transition-all hover:border-[#A477FF] hover:bg-[#A477FF]/20"
          >
            <span className="size-1.5 rounded-full bg-[#A477FF]" />
            <span>02. Client / Employment Work</span>
          </a>
          <a
            href="https://rajput-govind-porfolio-dark.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] px-4 py-2 font-mono text-xs font-medium text-[#E8EAF0]/85 transition-all hover:border-[#E8EAF0]/45 hover:bg-white/[0.09] hover:text-white"
          >
            <span>Founder Live Site</span>
            <Icon name="arrow-up-right" size={14} />
          </a>
        </div>
      </PageHeader>

      {/* SECTION 1: STUDIO PROPRIETARY PRODUCTS */}
      <section id="company-apps" aria-labelledby="company-apps-title" className="scroll-mt-24 bg-[#080A0F] py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#65D9E8] uppercase">
              <span className="size-1.5 rounded-full bg-[#65D9E8]" />
              01 // Proprietary Intellectual Property
            </div>
            <h2
              id="company-apps-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              GR Studio Creator Applications
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E8EAF0]/75 sm:text-lg">
              The products below are 100% conceptualized, built, owned, and maintained by{" "}
              <strong className="font-semibold text-white">GR Studio Creator</strong>. They include our live production
              releases and closed testing tracks on Google Play.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {products.map((product, index) => (
              <Reveal as="li" key={product.slug} delay={(index % 2) * 80}>
                <ProductCard product={product} headingLevel="h3" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* SECTION 2: FOUNDER CLIENT & EMPLOYEE WORK */}
      <ClientPortfolio />

      <section aria-label="Request a callback" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-16 sm:py-20">
        <Container>
          <Reveal>
            <QuickCallbackForm source="Portfolio Page" />
          </Reveal>
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // Collaborate or Hire"
        title="NEED CUSTOM MOBILE OR WEB ENGINEERING?"
        description="Whether you want to collaborate on our products or hire us to engineer your next mobile app or web platform, let's talk."
      />
    </>
  );
}
