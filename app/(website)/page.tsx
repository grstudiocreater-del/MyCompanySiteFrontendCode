import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { HomeContactCta } from "@/components/sections/HomeContactCta";
import { HomePortfolio } from "@/components/sections/HomePortfolio";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import { TechExpertise } from "@/components/sections/TechExpertise";
import { defaultTitle } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ path: "/" }),
  title: { absolute: defaultTitle },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechExpertise />
      <Products />
      <HomePortfolio />
      <HomeContactCta />
    </>
  );
}
