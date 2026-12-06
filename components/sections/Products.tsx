import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";

export function Products() {
  const [kidlearn, lumora, grm3u, talkbridge] = products;
  if (!kidlearn) return null;

  return (
    <section id="products" aria-labelledby="products-title" className="scroll-mt-20">
      {/* Band 1: Warm Studio Ivory Spotlight — Flagship Live Google Play App (KidLearn) */}
      <div className="border-t border-black/10 bg-[#f5f4ef] py-20 text-[#0b0d14] sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#2b2be8] uppercase">
                04 — Owned Android Applications
              </p>
              <h2
                id="products-title"
                className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-[#0b0d14] sm:text-5xl"
              >
                Products Built &amp; Shipped In-House
              </h2>
            </div>
            <Button
              href="/products"
              arrow
              className="self-start bg-[#0b0d14] text-white shadow-none hover:bg-[#2b2be8] focus-visible:outline-[#0b0d14] md:self-auto"
            >
              All {products.length} applications
            </Button>
          </Reveal>

          {/* Flagship Product Story: KidLearn */}
          <Reveal className="mt-12 grid items-center gap-10 rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,13,20,0.18)] sm:p-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Tilted showcase frame */}
            <Link
              href={`/products/${kidlearn.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d14]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {kidlearn.banner && (
                  <Image
                    src={kidlearn.banner}
                    alt={`${kidlearn.name} — ${kidlearn.tagline}`}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#070913]/90 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Live on Google Play
              </span>
            </Link>

            <div>
              <div className="flex items-center gap-3.5">
                {kidlearn.icon && (
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-[#f5f4ef] p-1">
                    <Image src={kidlearn.icon} alt="" fill sizes="48px" className="object-contain" />
                  </div>
                )}
                <div>
                  <p className="font-mono text-xs text-[#4b5160]">{kidlearn.packageId}</p>
                  <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0b0d14]">
                    {kidlearn.name}
                  </h3>
                </div>
              </div>

              <p className="mt-2 font-medium text-[#2b2be8]">{kidlearn.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-[#3f4451]">{kidlearn.shortDescription}</p>

              <ul className="mt-6 space-y-2 border-t border-black/10 pt-5 text-sm text-[#3f4451]">
                {kidlearn.features.slice(0, 3).map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Icon name="check" size={15} className="mt-0.5 shrink-0 text-[#2b2be8]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {kidlearn.links?.[0] && (
                  <a
                    href={kidlearn.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2b2be8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e1ec4]"
                  >
                    {kidlearn.links[0].label}
                    <Icon name="arrow-up-right" size={15} />
                  </a>
                )}
                <Link
                  href={`/products/${kidlearn.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#0b0d14] transition-colors hover:bg-black/5"
                >
                  Product details
                  <Icon name="arrow-right" size={15} />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Band 2: Dark Studio Differentiated Showcases for Closed-Testing Apps */}
      <div className="border-t border-white/[0.08] bg-[#0b0e1c] py-20 text-white sm:py-24">
        <Container className="space-y-10">
          {/* App 2: Lumora — Telemetry Split Panel */}
          {lumora && (
            <Reveal className="grid items-center gap-8 rounded-[24px] border border-white/[0.1] bg-[#101426] p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div className="order-2 lg:order-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
                    <span className="size-1.5 rounded-full bg-amber-400" />
                    Closed Testing
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{lumora.packageId}</span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  {lumora.icon && (
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0e1c] p-0.5">
                      <Image src={lumora.icon} alt="" fill sizes="44px" className="object-contain" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{lumora.name}</h3>
                    <p className="text-sm text-cyan-300">{lumora.tagline}</p>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-zinc-300">{lumora.shortDescription}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${lumora.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#070913] transition-colors hover:bg-zinc-200"
                  >
                    Join Closed Test
                    <Icon name="arrow-right" size={15} />
                  </Link>
                </div>
              </div>

              <Link
                href={`/products/${lumora.slug}`}
                className="group order-1 relative block aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070913] lg:order-2"
              >
                {lumora.banner && (
                  <Image
                    src={lumora.banner}
                    alt={`${lumora.name} — ${lumora.tagline}`}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                  />
                )}
              </Link>
            </Reveal>
          )}

          {/* App 3 & App 4: Asymmetric Duo — GR M3U Player Pro (Cinema Frame) & TalkBridge (AI Translation Split) */}
          <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
            {grm3u && (
              <Reveal className="flex flex-col overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#101426]">
                <Link
                  href={`/products/${grm3u.slug}`}
                  className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#070913]"
                >
                  {grm3u.banner && (
                    <Image
                      src={grm3u.banner}
                      alt={`${grm3u.name} — ${grm3u.tagline}`}
                      fill
                      sizes="(min-width: 1024px) 52vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#070913]/85 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-200 backdrop-blur-md">
                    Android TV • 4K Ultra HD
                  </span>
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-[#070913]/85 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-amber-400" />
                    Closed Testing
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    {grm3u.icon && (
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0e1c] p-0.5">
                        <Image src={grm3u.icon} alt="" fill sizes="40px" className="object-contain" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">{grm3u.name}</h3>
                      <p className="font-mono text-[11px] text-zinc-400">{grm3u.packageId}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-zinc-300">{grm3u.shortDescription}</p>
                  <div className="mt-auto pt-6">
                    <Link
                      href={`/products/${grm3u.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      Explore {grm3u.name}
                      <Icon name="arrow-right" size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}

            {talkbridge && (
              <Reveal delay={80} className="flex flex-col overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#14172b]">
                <Link
                  href={`/products/${talkbridge.slug}`}
                  className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#070913]"
                >
                  {talkbridge.banner && (
                    <Image
                      src={talkbridge.banner}
                      alt={`${talkbridge.name} — ${talkbridge.tagline}`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#070913]/85 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
                    On-Device Whisper AI
                  </span>
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-[#070913]/85 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-amber-400" />
                    Closed Testing
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    {talkbridge.icon && (
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0e1c] p-0.5">
                        <Image src={talkbridge.icon} alt="" fill sizes="40px" className="object-contain" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">{talkbridge.name}</h3>
                      <p className="font-mono text-[11px] text-zinc-400">{talkbridge.packageId}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-zinc-300">{talkbridge.shortDescription}</p>
                  <div className="mt-auto pt-6">
                    <Link
                      href={`/products/${talkbridge.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      Explore {talkbridge.name}
                      <Icon name="arrow-right" size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
