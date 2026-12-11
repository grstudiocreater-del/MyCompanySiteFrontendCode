"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type ProductsShowcaseProps = {
  products: Product[];
  categories: string[];
};

export function ProductsShowcase({ products, categories }: ProductsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<"all" | "production" | "closed-testing">("all");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const catMatch = selectedCategory === "All" || product.category === selectedCategory;
      const statusMatch = selectedStatus === "all" || product.status === selectedStatus;
      return catMatch && statusMatch;
    });
  }, [products, selectedCategory, selectedStatus]);

  const showFlagship = selectedCategory === "All" && selectedStatus === "all" && filtered.length > 0;
  const flagship = showFlagship ? filtered[0] : null;
  const gridItems = showFlagship ? filtered.slice(1) : filtered;

  return (
    <section aria-label="GR Studio Creator Products" className="bg-[#080A0F] pt-10 pb-20 sm:pt-14 sm:pb-28">
      <Container>
        {/* Interactive Category Filter Bar */}
        <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-2">
            {["All", ...categories].map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#555BFF]",
                    active
                      ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_20px_rgba(85,91,255,0.28)]"
                      : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:border-[#65D9E8]/40 hover:text-white",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Filter products by status" className="flex items-center gap-1 rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/70 p-1">
              {(
                [
                  { id: "all", label: "All Status" },
                  { id: "production", label: "Live" },
                  { id: "closed-testing", label: "Beta" },
                ] as const
              ).map((item) => {
                const active = selectedStatus === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedStatus(item.id)}
                    className={cn(
                      "rounded-full px-3 py-1 font-mono text-[11px] uppercase transition-colors",
                      active ? "bg-[#555BFF] text-white" : "text-[#E8EAF0]/65 hover:text-white",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs tracking-wider text-[#E8EAF0]/55 uppercase">
              Showing {String(filtered.length).padStart(2, "0")} of {String(products.length).padStart(2, "0")} Releases
            </p>
          </div>
        </div>

        {/* Product Showcase Grid */}
        <div className="mt-10 space-y-6">
          {flagship && (
            <div className="animate-[rise_0.5s_var(--ease-soft)_both]">
              <ProductCard product={flagship} layout="wide" headingLevel="h2" eager />
            </div>
          )}

          {gridItems.length > 0 && (
            <ul className={cn("grid gap-5 lg:gap-6", gridItems.length === 1 ? "md:grid-cols-1 max-w-xl" : "md:grid-cols-2 lg:grid-cols-3")}>
              {gridItems.map((product, index) => (
                <li
                  key={product.slug}
                  className="animate-[rise_0.5s_var(--ease-soft)_both]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <ProductCard product={product} headingLevel="h2" eager={!flagship && index === 0} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}

