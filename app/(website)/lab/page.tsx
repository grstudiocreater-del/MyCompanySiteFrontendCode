import type { Metadata } from "next";
import { EngineeringLab } from "@/components/lab/EngineeringLab";
import { PageHeader } from "@/components/layout/PageHeader";
import { InteractiveAppLab } from "@/components/products/InteractiveAppLab";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { labExperiments } from "@/data/lab";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Engineering Lab",
  description:
    "Explore GR Studio Creator's engineering experiments, interactive code patterns, and live product telemetry demonstrations.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Engineering Laboratory"
        title="Engineering Lab &amp; Prototypes."
        description="Inspect the real architectural patterns, code contracts, and interactive app demonstrations behind GR Studio Creator's software."
      />

      <section aria-label="Engineering experiments" className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-16">
          <EngineeringLab experiments={labExperiments} />
          <InteractiveAppLab />
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // Custom Engineering"
        title="WANT TO PROTOTYPE YOUR IDEA?"
        description="Explore our architecture or book a discovery call with our engineering team."
      />
    </>
  );
}
