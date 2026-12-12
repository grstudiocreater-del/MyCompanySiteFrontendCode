import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Client Onboarding",
  description:
    "Multi-step client onboarding wizard to share project goals, technical scope, design references, and stakeholders.",
  path: "/onboarding",
});

export default function OnboardingPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Client Onboarding"
        title="Client Onboarding Wizard."
        description="Complete your project kickoff details step by step. Save your draft locally anytime and submit directly to our engineering team."
      />

      <section aria-label="Client onboarding wizard" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <OnboardingWizard />
        </Container>
      </section>
    </>
  );
}
