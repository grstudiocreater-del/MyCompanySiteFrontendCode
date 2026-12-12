import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ApiPlayground } from "@/components/playground/ApiPlayground";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "API Playground",
  description:
    "Test GR Studio Creator's sandboxed demo API endpoints, validation contracts, and live health checks.",
  path: "/api-playground",
});

export default function ApiPlaygroundPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Interactive API Demo"
        title="API Playground."
        description="Execute live requests against our sandboxed Worker endpoints to inspect HTTP status codes, response timings, and JSON validation contracts."
      />

      <section aria-label="Interactive API playground" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <ApiPlayground />
        </Container>
      </section>
    </>
  );
}
