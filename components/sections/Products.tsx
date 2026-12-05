import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";
import { FEATURED_PRODUCT_LIMIT } from "@/lib/constants";

export function Products() {
  const featured = products.slice(0, FEATURED_PRODUCT_LIMIT);
  if (featured.length === 0) return null;

  const [flagship, ...rest] = featured;

  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#09090b] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="products-title"
              className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Owned Android Products &amp; Releases
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Built and published by GR Studio Creator—spanning live Google Play production apps and early-access
              closed beta tracks.
            </p>
          </div>
          <Button href="/products" variant="secondary" arrow className="self-start md:self-auto">
            View all {products.length} applications
          </Button>
        </Reveal>

        {flagship && (
          <Reveal className="mt-12">
            <ProductCard product={flagship} layout="wide" headingLevel="h3" />
          </Reveal>
        )}

        {rest.length > 0 && (
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {rest.map((product, index) => (
              <Reveal as="li" key={product.slug} delay={(index % 3) * 70}>
                <ProductCard product={product} layout="default" />
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
