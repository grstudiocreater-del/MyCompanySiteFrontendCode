import type { Metadata } from "next";
import { ProjectAssistant } from "@/components/assistant/ProjectAssistant";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "AI Project Requirement Assistant",
  description:
    "Convert your software idea into structured modules, recommended technologies, and discovery questions.",
  path: "/project-assistant",
});

export default function ProjectAssistantPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Project Discovery Assistant"
        title="AI Project Requirement Assistant."
        description="Describe what you want to build and generate structured technical requirements, suggested modules, and discovery questions."
      />

      <section aria-label="AI project requirement assistant" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <ProjectAssistant />
        </Container>
      </section>
    </>
  );
}
