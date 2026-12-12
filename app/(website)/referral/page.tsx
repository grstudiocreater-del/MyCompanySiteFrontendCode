import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReferralForm } from "@/components/referral/ReferralForm";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Client Referral Program",
  description:
    "Introduce a client or team looking for mobile, web, or backend engineering to GR Studio Creator.",
  path: "/referral",
});

export default function ReferralPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Partner Referrals"
        title="Client Referral Program."
        description="Know a founder or business looking for reliable software engineering? Introduce them below."
      />

      <section aria-label="Referral registration" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <ReferralForm />
        </Container>
      </section>
    </>
  );
}
