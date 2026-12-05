import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/data/products";
import { primaryCta } from "@/data/navigation";

export function Hero() {
  const flagship = products[0];
  const secondaryApps = products.slice(1, 4);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[#09090b] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Restrained studio atmospheric glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,59,245,0.18),rgba(124,58,237,0.08)_45%,transparent_70%)] blur-3xl"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: Editorial Copy & CTAs */}
        <div className="min-w-0 max-w-2xl">
          <p className="text-sm font-medium text-zinc-400">
            GR Studio Creator — Software &amp; Product Studio
          </p>

          <h1
            id="hero-title"
            className="mt-4 font-display text-[2.5rem] leading-[1.04] font-bold tracking-[-0.035em] text-white sm:text-5xl lg:text-[4.25rem]"
          >
            Thoughtful software, engineered for real-world craft.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            We design and build native Android apps, cross-platform mobile experiences, and fast web platforms—backed by
            shipped Google Play products and production client engineering.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Button href="/products" size="lg" arrow>
              Explore Applications
            </Button>
            <Button href={primaryCta.href} size="lg" variant="secondary">
              Start a Project
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="font-display text-lg font-semibold text-white">Google Play Live</p>
              <p className="mt-1 text-sm text-zinc-400">Published &amp; closed-beta Android apps</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">Mobile &amp; Web</p>
              <p className="mt-1 text-sm text-zinc-400">Kotlin, React Native, Next.js &amp; APIs</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">Direct Studio</p>
              <p className="mt-1 text-sm text-zinc-400">Led by Founder Govind Rajput</p>
            </div>
          </div>
        </div>

        {/* Right: Real Product Showcase */}
        <div className="relative min-w-0">
          <div className="rounded-[28px] border border-white/[0.1] bg-[#111116] p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:p-5">
            {/* Flagship Live Product */}
            {flagship && (
              <Link
                href={`/products/${flagship.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b10] transition-colors hover:border-indigo-400/40"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07070a]">
                  {flagship.banner && (
                    <picture className="block size-full">
                      <source
                        media="(max-width: 639px)"
                        srcSet={flagship.banner.replace(".webp", "-sm.webp")}
                        type="image/webp"
                      />
                      <img
                        src={flagship.banner}
                        alt={`${flagship.name} — ${flagship.tagline} banner`}
                        width={1024}
                        height={682}
                        fetchPriority="high"
                        decoding="async"
                        className="size-full object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                      />
                    </picture>
                  )}
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#09090b]/80 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Live on Google Play
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    {flagship.icon && (
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#14141c] p-1">
                        <Image
                          src={flagship.icon}
                          alt={`${flagship.name} icon`}
                          fill
                          sizes="48px"
                          className="object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold text-white transition-colors group-hover:text-indigo-300">
                        {flagship.name}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {flagship.category} • {flagship.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors group-hover:border-indigo-400/50 group-hover:bg-indigo-500/20 group-hover:text-white">
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                </div>
              </Link>
            )}

            {/* Secondary Shipped / Beta Apps */}
            <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
              {secondaryApps.map((app) => (
                <Link
                  key={app.slug}
                  href={`/products/${app.slug}`}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors hover:border-indigo-400/35 hover:bg-white/[0.05] sm:flex-col sm:items-start"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    {app.icon && (
                      <div className="relative size-9 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#14141c] p-0.5">
                        <Image src={app.icon} alt={`${app.name} icon`} fill sizes="36px" className="object-contain" />
                      </div>
                    )}
                    <span className="shrink-0 font-mono text-[10px] tracking-wider text-amber-300/90 uppercase">
                      Beta
                    </span>
                  </div>
                  <div className="w-full min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-white transition-colors group-hover:text-indigo-300">
                      {app.name}
                    </p>
                    <p className="truncate text-xs text-zinc-400">{app.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
