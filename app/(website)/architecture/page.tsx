import type { Metadata } from "next";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { architectureBlueprints } from "@/data/architectures";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Interactive Architecture Explorer",
  description:
    "Explore GR Studio Creator's Mobile, E-Commerce, SaaS, Real-Time, and Microservices system architectures interactively.",
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // System Design"
        title="Interactive Architecture Explorer."
        description="Click any layer or component to inspect responsibilities, caching boundaries, and communication flows across our reference architectures."
      />

      <section aria-label="Interactive architecture explorer" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <ArchitectureExplorer blueprints={architectureBlueprints} />
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // System Architecture"
        title="NEED AN ARCHITECTURE REVIEW?"
        description="Share your scale, latency, and security requirements with our engineering team."
      />
    </>
  );
}
