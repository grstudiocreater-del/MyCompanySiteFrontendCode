import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { UiGeneratorWorkspace } from "@/components/ui-generator/UiGeneratorWorkspace";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "AI Idea to UI Generator",
  description:
    "Describe your software idea in natural language and explore interactive multi-screen UI concepts rendered safely in real time.",
  path: "/ai-ui-generator",
});

export default function AiUiGeneratorPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // AI UI Studio"
        title="AI Idea to UI Generator."
        description="Describe your application idea in plain language, inspect the generated screens across Desktop, Tablet, and Mobile, customize the theme, and send your requirements to our team."
      />

      <section aria-label="AI UI generator workspace" className="bg-[#080A0F] py-12 sm:py-16">
        <Container className="max-w-[1440px]">
          <UiGeneratorWorkspace />
        </Container>
      </section>
    </>
  );
}
