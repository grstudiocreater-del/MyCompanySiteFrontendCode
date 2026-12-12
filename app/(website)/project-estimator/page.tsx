import type { Metadata } from "next";
import { QuickCallbackForm } from "@/components/contact/QuickCallbackForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { BudgetEstimator } from "@/components/services/BudgetEstimator";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Project Scope & Quote Planner",
  description:
    "Configure your mobile, web, backend, or AI project requirements to get an estimated timeline and request a tailored quote.",
  path: "/project-estimator",
});

export default function ProjectEstimatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Project Planning"
        title="Project Scope &amp; Timeline Planner."
        description="Configure your project category, complexity, required modules, and preferred stack—then contact our team for a tailored quote."
      />

      <section aria-label="Interactive project budget estimator" className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-16">
          <Reveal>
            <BudgetEstimator />
          </Reveal>

          <div id="discovery-call" className="scroll-mt-24">
            <Reveal>
              <QuickCallbackForm source="Project Estimator" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
