import type { Metadata } from "next";
import { CareersBoard } from "@/components/careers/CareersBoard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Careers & Collaboration",
  description:
    "Explore engineering opportunities, internships, and freelance collaboration with GR Studio Creator.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Careers & Collaboration"
        title="Work With Our Engineering Team."
        description="Connect with GR Studio Creator for engineering roles, internships, or project-based freelance collaboration."
      />

      <section aria-label="Careers and collaboration" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <CareersBoard />
        </Container>
      </section>
    </>
  );
}
