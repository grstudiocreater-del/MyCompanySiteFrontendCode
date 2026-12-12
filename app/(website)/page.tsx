import type { Metadata } from "next";
import { QuickCallbackForm } from "@/components/contact/QuickCallbackForm";
import { InteractiveAppLab } from "@/components/products/InteractiveAppLab";
import { BeyondHero } from "@/components/sections/home/BeyondHero";
import { ClientCollaborations } from "@/components/sections/home/ClientCollaborations";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { DigitalWorlds } from "@/components/sections/home/DigitalWorlds";
import { EngineeringProcess } from "@/components/sections/home/EngineeringProcess";
import { ScrollProgress } from "@/components/sections/home/ScrollProgress";
import { StudioCursor } from "@/components/sections/home/StudioCursor";
import { StudioStatement } from "@/components/sections/home/StudioStatement";
import { WhatWeEngineer } from "@/components/sections/home/WhatWeEngineer";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { brand, defaultTitle } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";

const homeDescription =
  "GR Studio Creator is a software development studio building native Android apps, mobile applications, web platforms, and custom backend APIs.";

export const metadata: Metadata = {
  ...createMetadata({ path: "/", description: homeDescription }),
  title: { absolute: defaultTitle },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: brand.name,
      url: brand.website,
      email: brand.email,
      description: homeDescription,
      founder: {
        "@type": "Person",
        name: "Govind Rajput",
      },
    },
    {
      "@type": "WebSite",
      name: brand.name,
      url: brand.website,
      description: homeDescription,
    },
    {
      "@type": "ItemList",
      name: "Software Engineering Services",
      itemListElement: services.map((service, index) => ({
        "@type": "Service",
        position: index + 1,
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: brand.name,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ScrollProgress />
      <StudioCursor />
      <div className="overflow-x-clip">
        <BeyondHero />
        <StudioStatement />
        <DigitalWorlds />
        <section aria-label="Interactive App Lab" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-16 sm:py-20">
          <Container>
            <InteractiveAppLab />
          </Container>
        </section>
        <WhatWeEngineer />
        <ClientCollaborations />
        <TestimonialsSection />
        <EngineeringProcess />
        <section aria-label="Book a discovery call" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-16 sm:py-20">
          <Container>
            <QuickCallbackForm source="Home Page" />
          </Container>
        </section>
        <ClosingCta />
      </div>
    </>
  );
}
