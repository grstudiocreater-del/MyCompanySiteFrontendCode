import type { Metadata } from "next";
import { FeedbackPortal } from "@/components/feedback/FeedbackPortal";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { roadmapItems } from "@/data/roadmap";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Product Feedback & Roadmap",
  description:
    "View active product tracks and submit feature suggestions or bug reports for KidLearn, Lumora, GR M3U Player Pro, and TalkBridge.",
  path: "/feedback",
});

export default function FeedbackPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Product Feedback & Roadmap"
        title="Product Roadmap &amp; Feedback."
        description="Explore current release tracks for KidLearn, Lumora, GR M3U Player Pro, and TalkBridge, or send feature suggestions directly to our team."
      />

      <section aria-label="Product feedback and roadmap" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <FeedbackPortal items={roadmapItems} />
        </Container>
      </section>
    </>
  );
}

