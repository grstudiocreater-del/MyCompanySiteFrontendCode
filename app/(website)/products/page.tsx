import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { InteractiveAppLab } from "@/components/products/InteractiveAppLab";
import { ProductComparison } from "@/components/products/ProductComparison";
import { ProductsShowcase } from "@/components/products/ProductsShowcase";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Products",
  description: "A gallery of the digital products we've designed and built around real people and everyday needs.",
  path: "/products",
});

export default function ProductsPage() {
  const categories = Array.from(new Set(products.map((product) => product.category)));
  const liveCount = products.filter((p) => p.status === "production").length;
  const betaCount = products.filter((p) => p.status === "closed-testing").length;

  return (
    <>
      <PageHeader
        eyebrow="GR // Proprietary Software"
        title="Digital Products Built to Ship."
        description="Explore our live releases and early access beta applications on Google Play. Every product below is conceptualized, engineered, and maintained by GR Studio Creator."
        aside={
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <div>
              <p className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/55 uppercase">Total Apps</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#E8EAF0]">
                {String(products.length).padStart(2, "0")}
              </p>
            </div>
            <div className="border-l border-[#E8EAF0]/10 pl-3">
              <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Live</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {String(liveCount).padStart(2, "0")}
              </p>
            </div>
            <div className="border-l border-[#E8EAF0]/10 pl-3">
              <p className="font-mono text-[10px] tracking-wider text-[#A477FF] uppercase">Beta</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {String(betaCount).padStart(2, "0")}
              </p>
            </div>
          </div>
        }
      />

      <ProductsShowcase products={products} categories={categories} />

      <section aria-label="Interactive App Lab" className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-16 sm:py-20">
        <Container className="space-y-16">
          <ProductComparison />
          <InteractiveAppLab />
        </Container>
      </section>

      <InnerClosingCta
        eyebrow="GR // Custom Product Engineering"
        title="SOMETHING YOU'D LIKE TO SEE BUILT?"
        description="Tell us about an idea, a workflow problem, or a mobile product you wish existed."
      />
    </>
  );
}
