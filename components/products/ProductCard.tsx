import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductVisual } from "@/components/products/ProductArt";
import { Icon } from "@/components/ui/Icon";
import { assetExists } from "@/lib/assets";
import { cn, stretchedLink } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  /** "wide" places the visual beside the text on large screens. */
  layout?: "default" | "wide";
  headingLevel?: "h2" | "h3";
  /** Load the visual eagerly (for a card that is the page's main visual). */
  eager?: boolean;
};

/**
 * Obsidian Prism product card: Graphite surface (#171B26), Electric Blue / Ice Cyan
 * refraction on hover, status badge, and stretched detail link.
 */
export function ProductCard({ product, layout = "default", headingLevel: Heading = "h3", eager }: ProductCardProps) {
  const wide = layout === "wide";
  const tags = product.highlights ?? product.features.slice(0, 3);
  const isLive = product.status === "production";
  const iconSrc = assetExists(product.icon) ? product.icon : null;

  return (
    <article
      className={cn(
        "group sheen-trigger relative flex h-full flex-col rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md",
        "transition-[transform,background-color,border-color,box-shadow] duration-300 ease-soft",
        "hover:-translate-y-1.5 hover:border-[#555BFF]/55 hover:bg-[#171B26] hover:shadow-[0_24px_60px_-15px_rgba(85,91,255,0.35)]",
        "focus-within:border-[#65D9E8]/55 focus-within:bg-[#171B26]",
        wide && "lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-stretch",
      )}
    >
      {/* Top edge prism highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#65D9E8]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="sheen relative rounded-[20px]">
        <ProductVisual
          name={product.name}
          artwork={product.artwork}
          icon={product.icon}
          banner={product.banner}
          image={product.images[0]}
          eager={eager}
          alt={`${product.name} preview`}
          className={cn(
            product.banner ? "aspect-[16/9.5]" : "aspect-[4/3]",
            "rounded-[20px] border border-[#E8EAF0]/8 transition-transform duration-500 ease-soft group-hover:scale-[1.015] group-focus-within:scale-[1.015]",
            wide && "lg:aspect-auto lg:h-full lg:min-h-[400px]",
          )}
        />

        {/* Category tag */}
        <span className="absolute top-3.5 left-3.5 z-10 rounded-full border border-[#E8EAF0]/15 bg-[#080A0F]/85 px-3 py-1 font-mono text-[11px] tracking-wider text-[#E8EAF0]/90 uppercase backdrop-blur-md">
          {product.category}
        </span>

        {/* Release status badge */}
        <span
          className={cn(
            "absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border bg-[#080A0F]/85 px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase backdrop-blur-md",
            isLive
              ? "border-[#65D9E8]/40 text-[#65D9E8]"
              : "border-[#A477FF]/40 text-[#A477FF]",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              isLive ? "bg-[#65D9E8] shadow-[0_0_8px_#65D9E8]" : "bg-[#A477FF]",
            )}
          />
          {isLive ? "Play Store Live" : "Closed Testing"}
        </span>

        {/* Hover highlights */}
        <ul
          aria-label={`${product.name} highlights`}
          className="absolute inset-x-3.5 bottom-3.5 z-10 hidden flex-wrap gap-1.5 opacity-0 translate-y-2 transition-[opacity,transform] duration-300 ease-soft sm:flex group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        >
          {tags.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full border border-[#E8EAF0]/15 bg-[#080A0F]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E8EAF0] backdrop-blur-md"
            >
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className={cn("flex flex-1 flex-col px-3.5 pt-5 pb-3.5 sm:px-4", wide && "lg:justify-center lg:px-10 lg:py-10")}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            aria-hidden
            className="block h-0.5 w-12 origin-left scale-x-50 rounded-full bg-[#555BFF]/50 transition-[transform,background-color] duration-300 ease-soft group-hover:scale-x-100 group-hover:bg-[#65D9E8] group-focus-within:scale-x-100 group-focus-within:bg-[#65D9E8]"
          />
          {product.packageId && (
            <span className="truncate font-mono text-[11px] text-[#E8EAF0]/45">{product.packageId}</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="size-10 shrink-0 rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F] object-contain p-1"
            />
          )}
          <div className="min-w-0">
            <Heading
              className={cn(
                "font-display font-bold tracking-[-0.03em] text-[#E8EAF0] transition-colors group-hover:text-white",
                wide ? "text-3xl lg:text-4xl" : "text-2xl",
              )}
            >
              {product.name}
            </Heading>
            {product.tagline && (
              <p className="mt-0.5 truncate text-[13px] font-medium text-[#65D9E8]/85">{product.tagline}</p>
            )}
          </div>
        </div>

        <p className={cn("mt-3.5 leading-relaxed text-[#E8EAF0]/70", wide ? "lg:text-lg" : "text-[15px]")}>
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6">
          <Link
            href={`/products/${product.slug}`}
            className={cn(
              "inline-flex min-h-10 items-center gap-3 rounded-full text-[14px] font-medium text-[#E8EAF0] transition-colors group-hover:text-[#65D9E8]",
              stretchedLink("after:rounded-[28px]"),
            )}
          >
            <span>{isLive ? "Explore Product" : "View Beta & Details"}</span>
            <span className="sr-only">: {product.name}</span>
            <span className="grid size-9 place-items-center rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] transition-[background-color,border-color,color] duration-300 ease-soft group-hover:border-[#555BFF] group-hover:bg-[#555BFF] group-hover:text-white">
              <Icon name="arrow-right" size={16} className="transition-transform duration-200 ease-soft group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
