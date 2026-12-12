import type { Metadata } from "next";
import { InsightsList } from "@/components/insights/InsightsList";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { insightArticles } from "@/data/insights";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Engineering Insights",
  description:
    "Architecture notes and engineering guides across Mobile, Web, Backend, Cloud & DevOps, and On-Device AI from GR Studio Creator.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Engineering Insights"
        title="Architecture &amp; Engineering Notes."
        description="Practical technical notes from building and shipping Google Play apps, real-time mobile systems, and edge web platforms."
      />

      <section aria-label="Engineering articles" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <InsightsList articles={insightArticles} />
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // Build With Us"
        title="NEED HELP ARCHITECTING YOUR SYSTEM?"
        description="Talk with our engineering team about mobile, web, backend, or AI architecture."
      />
    </>
  );
}

