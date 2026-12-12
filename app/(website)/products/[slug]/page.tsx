import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BetaAccessForm } from "@/components/products/BetaAccessForm";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductVisual } from "@/components/products/ProductArt";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { getProduct, products } from "@/data/products";
import { changelogEntries } from "@/data/changelog";
import { assetExists } from "@/lib/assets";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";
import { cn, pad } from "@/lib/utils";

// Unknown slugs get the static 404 page instead of an on-demand render.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return createMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const paragraphs = product.description.split(/\n\s*\n/).filter(Boolean);
  const screenshots = product.images.filter(
    (src) => assetExists(src) && src !== product.icon && !src.includes("-v2"),
  );
  const links = product.links ?? [];
  const others = products.filter((item) => item.slug !== product.slug).slice(0, 3);
  const isLive = product.status === "production";
  const iconSrc = assetExists(product.icon) ? product.icon : null;
  const changelog = changelogEntries.find((entry) => entry.productSlug === product.slug);

  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: product.name,
        applicationCategory: product.category,
        operatingSystem: "Android",
        description: product.shortDescription,
        url: `${brand.website}/products/${product.slug}`,
        publisher: {
          "@type": "Organization",
          name: brand.name,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.website },
          { "@type": "ListItem", position: 2, name: "Products", item: `${brand.website}/products` },
          { "@type": "ListItem", position: 3, name: product.name, item: `${brand.website}/products/${product.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="bg-[#080A0F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {/* Cinematic Product Hero */}
      <section className="relative overflow-hidden border-b border-[#E8EAF0]/10 pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-36 right-0 h-[520px] w-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(85,91,255,0.18),rgba(164,119,255,0.08)_45%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(232,234,240,0.07)_1px,transparent_0)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_75%_80%_at_75%_20%,black,transparent_75%)] opacity-35"
        />

        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="animate-[rise_0.45s_var(--ease-soft)_both]">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-[#E8EAF0]/60 uppercase">
              <li>
                <Link href="/products" className="inline-flex min-h-8 items-center transition-colors hover:text-[#65D9E8]">
                  Products
                </Link>
              </li>
              <li aria-hidden className="text-[#E8EAF0]/30">/</li>
              <li aria-current="page" className="text-[#E8EAF0]">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
            <div>
              <div className="kinetic-mask flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#E8EAF0]/15 bg-[#171B26] px-3 py-1 font-mono text-[11px] tracking-wider text-[#E8EAF0]/85 uppercase">
                  {product.category}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase",
                    isLive
                      ? "border-[#65D9E8]/40 bg-[#65D9E8]/10 text-[#65D9E8]"
                      : "border-[#A477FF]/40 bg-[#A477FF]/10 text-[#A477FF]",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      isLive ? "bg-[#65D9E8] shadow-[0_0_8px_#65D9E8]" : "bg-[#A477FF]",
                    )}
                  />
                  {isLive ? "Play Store Live" : "Closed Testing (Beta)"}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                {iconSrc && (
                  <Image
                    src={iconSrc}
                    alt={`${product.name} icon`}
                    width={64}
                    height={64}
                    priority
                    className="size-14 shrink-0 rounded-2xl border border-[#E8EAF0]/15 bg-[#171B26] object-contain p-1.5 shadow-lg sm:size-16"
                  />
                )}
                <div>
                  <h1 className="kinetic-mask font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.04em] text-[#E8EAF0] [animation-delay:80ms] sm:text-6xl">
                    {product.name}
                  </h1>
                  {product.packageId && (
                    <p className="mt-1.5 font-mono text-xs text-[#E8EAF0]/50">{product.packageId}</p>
                  )}
                </div>
              </div>

              {product.tagline && (
                <p className="kinetic-mask mt-5 font-display text-xl tracking-[-0.02em] text-[#65D9E8] [animation-delay:140ms] sm:text-2xl">
                  {product.tagline}
                </p>
              )}

              <p className="kinetic-mask mt-4 max-w-xl text-base leading-relaxed text-[#E8EAF0]/75 [animation-delay:200ms] sm:text-lg">
                {product.shortDescription}
              </p>

              {links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3.5 animate-[rise_0.6s_var(--ease-soft)_both] [animation-delay:260ms]">
                  {links.map((link) => {
                    const external = link.href.startsWith("http");
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="sheen inline-flex min-h-13 items-center gap-2.5 rounded-full bg-[#555BFF] px-7 text-base font-medium text-white shadow-[0_0_28px_rgba(85,91,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6469ff] hover:shadow-[0_0_36px_rgba(85,91,255,0.65)] active:translate-y-px"
                      >
                        <span>{link.label}</span>
                        <Icon name="arrow-up-right" size={18} />
                      </a>
                    );
                  })}
                  <Button
                    href="/contact"
                    size="lg"
                    variant="secondary"
                    className="border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.08]"
                  >
                    Ask a Question
                  </Button>
                </div>
              )}

              {product.highlights && product.highlights.length > 0 && (
                <ul aria-label="Highlights" className="mt-8 flex flex-wrap gap-2">
                  {product.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-1.5 rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-3 py-1.5 font-mono text-xs font-medium text-[#E8EAF0]/85"
                    >
                      <Icon name="check" size={13} strokeWidth={2.5} className="text-[#65D9E8]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

              {product.techStack && product.techStack.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#E8EAF0]/55 uppercase">
                    Technology Stack
                  </p>
                  <ul aria-label="Technology stack" className="mt-2.5 flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-[#555BFF]/30 bg-[#555BFF]/10 px-2.5 py-1 font-mono text-[11px] text-[#65D9E8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="group prism-emerge">
              <div className="rounded-[32px] border border-[#E8EAF0]/14 bg-[#171B26]/70 p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-md">
                <ProductVisual
                  name={product.name}
                  image={product.images[0]}
                  icon={product.icon}
                  banner={product.banner}
                  artwork={product.artwork}
                  alt={`${product.name} preview`}
                  eager
                  className={cn(
                    "overflow-hidden rounded-[24px] border border-[#E8EAF0]/10 bg-[#080A0F]",
                    product.banner ? "aspect-[16/9]" : "aspect-[5/4]",
                  )}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Overview & Feature Architecture */}
      <section aria-labelledby="overview-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              01 // Overview
            </p>
            <h2
              id="overview-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
            >
              About {product.name}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#E8EAF0]/75 sm:text-lg">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {product.features.length > 0 && (
            <Reveal>
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
                02 // Key Capabilities
              </p>
              <ul className="mt-5 space-y-3">
                {product.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="group flex items-start gap-4 rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/75 p-5 transition-colors duration-200 hover:border-[#555BFF]/45 hover:bg-[#171B26]"
                  >
                    <span className="mt-0.5 shrink-0 rounded-lg border border-[#555BFF]/35 bg-[#555BFF]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#65D9E8]">
                      {pad(index + 1)}
                    </span>
                    <span className="text-[16px] leading-relaxed text-[#E8EAF0]/90">{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </Container>
      </section>

      {/* Screenshots & Visual Storytelling */}
      {screenshots.length > 0 && (
        <section aria-labelledby="screens-title" className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-28">
          <Container>
            <Reveal>
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
                03 // Visual Showcase
              </p>
              <h2
                id="screens-title"
                className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
              >
                A closer look
              </h2>
            </Reveal>

            <div className="mt-10 space-y-8">
              {screenshots.map((src, index) => {
                const isWide = src.includes("banner") || src.includes("feature") || src === product.banner;
                return (
                  <Reveal key={src} delay={index * 90}>
                    <div className="group overflow-hidden rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-5">
                      <div
                        className={cn(
                          "relative flex items-center justify-center overflow-hidden rounded-[20px] bg-[#080A0F]",
                          isWide ? "aspect-[16/9] sm:aspect-[2/1] w-full" : "mx-auto aspect-[4/5] max-w-sm",
                        )}
                      >
                        <Image
                          src={src}
                          alt={`${product.name} showcase ${index + 1}`}
                          fill
                          sizes={isWide ? "100vw" : "(min-width: 1024px) 33vw, 100vw"}
                          className="object-contain object-center transition-transform duration-500 ease-soft group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Closed Testing Beta Access Form */}
      {!isLive && (
        <section id="beta-access" aria-label="Join Closed Testing" className="scroll-mt-24 border-t border-[#E8EAF0]/10 bg-[#080A0F] py-16 sm:py-20">
          <Container>
            <Reveal>
              <BetaAccessForm productName={product.name} packageId={product.packageId} />
            </Reveal>
          </Container>
        </section>
      )}

      {/* Release Notes & Documentation */}
      {changelog && (
        <section aria-label="Release notes and documentation" className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-16 sm:py-20">
          <Container className="space-y-6">
            <Reveal>
              <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                      Release Track // {changelog.version}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
                      {changelog.title}
                    </h2>
                  </div>
                  <Link
                    href="/updates"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]/80 transition-colors hover:border-[#65D9E8]/50 hover:text-white"
                  >
                    <span>All Updates</span>
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#E8EAF0]/75">{changelog.summary}</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {changelog.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/70 p-3.5 text-sm text-[#E8EAF0]/80"
                    >
                      <Icon name="check" size={14} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#65D9E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Getting Started & Documentation */}
            <Reveal>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/75 p-5">
                  <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Getting Started</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                    {isLive
                      ? `Install ${product.name} directly from Google Play (${product.packageId}) on Android.`
                      : `Request access via the Closed Testing form above using your Google Play email (${product.packageId}).`}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/75 p-5">
                  <p className="font-mono text-[10px] tracking-wider text-[#A477FF] uppercase">Troubleshooting</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                    Ensure you are on the latest build and review permissions or device steps on our{" "}
                    <Link href="/support" className="text-[#65D9E8] underline underline-offset-4">Support Hub</Link>.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/75 p-5">
                  <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Feedback &amp; Roadmap</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                    Suggest improvements or track upcoming milestones in the{" "}
                    <Link href="/feedback" className="text-[#65D9E8] underline underline-offset-4">Feedback Portal</Link>.
                  </p>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Links + Support Split */}
      <section aria-label="Links and support" className="border-t border-[#E8EAF0]/10 py-20 sm:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-8 shadow-xl backdrop-blur-md sm:p-10">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                  {links.length > 0 ? "Access & Release" : "Questions"}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#E8EAF0]">
                  {links.length > 0 ? `Get ${product.name}` : `Curious about ${product.name}?`}
                </h2>
                {links.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {links.map((link) => {
                      const external = link.href.startsWith("http");
                      return (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="group inline-flex min-h-10 items-center gap-2 text-lg font-medium text-[#E8EAF0] transition-colors hover:text-[#65D9E8]"
                          >
                            <span>{link.label}</span>
                            <Icon
                              name="arrow-up-right"
                              size={18}
                              className="text-[#E8EAF0]/55 transition-transform duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#65D9E8]"
                            />
                            {external && <span className="sr-only">(opens in a new tab)</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="mt-3 max-w-md leading-relaxed text-[#E8EAF0]/70">
                    Ask us anything about what it does or how to get it.
                  </p>
                )}
              </div>
              <div className="mt-8 pt-4">
                <Button
                  href="/contact"
                  variant="secondary"
                  arrow
                  className="border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
                >
                  Ask a question
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#555BFF]/30 bg-gradient-to-br from-[#171B26] via-[#181C30] to-[#171B26] p-8 text-white shadow-xl backdrop-blur-md sm:p-10">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl border border-[#555BFF]/40 bg-[#555BFF]/15 text-[#65D9E8]">
                  <Icon name="lifebuoy" size={22} />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-[#E8EAF0]">
                  Need help?
                </h2>
                <p className="mt-3 max-w-md leading-relaxed text-[#E8EAF0]/70">
                  Check the support page for common questions, or send us a message about {product.name}.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href="/support"
                  variant="primary"
                  arrow
                  className="bg-[#555BFF] bg-none shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
                >
                  Visit support
                </Button>
                <Button
                  href="/contact"
                  variant="secondary"
                  className="border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
                >
                  Contact us
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* More Products */}
      {others.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-[#E8EAF0]/10 py-20 sm:py-28">
          <Container>
            <Reveal className="flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
                  Continue Exploring
                </p>
                <h2
                  id="more-title"
                  className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
                >
                  More from GR Studio
                </h2>
              </div>
              <Link
                href="/products"
                className="hidden font-mono text-xs tracking-wider text-[#E8EAF0]/70 uppercase transition-colors hover:text-[#65D9E8] sm:inline-flex"
              >
                View all products →
              </Link>
            </Reveal>

            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {others.map((item, index) => (
                <Reveal as="li" key={item.slug} delay={index * 80}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <InnerClosingCta
        eyebrow={`GR // ${product.name}`}
        title="INTERESTED IN BUILDING SOMETHING SIMILAR?"
        description="Whether you need a native Android release, a cross-platform mobile app, or a custom product, let's talk."
      />
    </article>
  );
}
