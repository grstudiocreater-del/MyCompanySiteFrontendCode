"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

function StatusBadge({ status }: { status?: Product["status"] }) {
  const isLive = status === "production";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-wider uppercase",
        isLive
          ? "border-[#65D9E8]/35 bg-[#65D9E8]/10 text-[#65D9E8]"
          : "border-[#A477FF]/35 bg-[#A477FF]/10 text-[#A477FF]",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isLive ? "bg-[#65D9E8] shadow-[0_0_8px_#65D9E8]" : "bg-[#A477FF]",
        )}
      />
      {isLive ? "Live on Google Play" : "Closed Testing"}
    </span>
  );
}

function ProductIdentity({
  product,
  indexLabel,
  compact = false,
}: {
  product: Product;
  indexLabel: string;
  compact?: boolean;
}) {
  const iconSrc =
    product.slug === "kidlearn"
      ? "/images/products/kidlearn.svg"
      : (product.icon ?? product.images[0] ?? "/images/gr-logo.webp");
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatusBadge status={product.status} />
        <span className="font-mono text-[11px] text-[#9CA3AF]">
          {`${indexLabel} // ${product.category}`}
        </span>
      </div>

      <div className={cn("flex items-center gap-3.5", compact ? "mt-4" : "mt-5")}>
        <Image
          src={iconSrc}
          alt=""
          width={compact ? 42 : 48}
          height={compact ? 42 : 48}
          loading="lazy"
          className={cn(
            "shrink-0 rounded-xl border border-white/10 bg-[#080A0F] object-contain p-1",
            compact ? "size-11" : "size-12",
          )}
        />
        <div>
          <h3 className={cn("font-display font-extrabold tracking-tight text-white", compact ? "text-2xl" : "text-2xl sm:text-3xl")}>
            {product.name}
          </h3>
          {product.packageId && <p className="font-mono text-[11px] text-[#9CA3AF]">{product.packageId}</p>}
        </div>
      </div>
    </>
  );
}

export function DigitalWorlds() {
  const [kidlearn, lumora, grm3u, talkbridge] = products;
  const [kidlearnFeatureIdx, setKidlearnFeatureIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "120px 0px" },
      );
      io.observe(root);
      return () => io.disconnect();
    }
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !isDesktopPointer) return;

    const frames = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax-frame]"));
    if (!frames.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 900;
      for (const el of frames) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-7, Math.min(7, centerOffset * -12));
        el.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="selected-worlds"
      ref={sectionRef}
      aria-labelledby="digital-worlds-title"
      className={cn(
        "relative border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28",
        !inView && "is-paused",
      )}
    >
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
              03 // Selected Digital Worlds — Owned Products
            </p>
            <h2
              id="digital-worlds-title"
              className="mt-3 font-display text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Four distinct worlds, built in-house.
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#E8EAF0]/70 uppercase transition-colors hover:text-[#65D9E8]"
          >
            <span>All {products.length} products</span>
            <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <div className="mt-12 space-y-8 sm:space-y-12">
          {/* STAGE 01: KidLearn — Full-Width Hero Showcase */}
          {kidlearn && (
            <article
              data-cursor="project"
              className="group relative min-w-0 overflow-hidden rounded-3xl border border-[#E8EAF0]/14 bg-[#171B26] transition-all duration-300 hover:border-[#65D9E8]/45 lg:hover:-translate-y-0.5"
            >
              <div className="grid items-stretch lg:grid-cols-[1.24fr_0.76fr]">
                <div className="relative flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(101,217,232,0.12),#080A0F_75%)] p-4 sm:p-6 lg:p-8">
                  <div
                    aria-hidden
                    className="prism-glow-breathe pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(101,217,232,0.12),transparent_70%)] blur-2xl"
                  />
                  <div
                    data-reveal="ignite"
                    data-parallax-frame=""
                    className="relative aspect-[1024/500] w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                  >
                    <div
                      className="relative size-full transition-transform duration-150 ease-out will-change-transform"
                      style={{ transform: "translate3d(0, var(--parallax-y, 0px), 0)" }}
                    >
                      <Image
                        src={kidlearn.banner ?? kidlearn.images[0] ?? "/images/gr-logo.webp"}
                        alt={`${kidlearn.name} — ${kidlearn.tagline ?? kidlearn.category}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-contain transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
                  <div>
                    <ProductIdentity product={kidlearn} indexLabel="01" />

                    <p className="mt-5 text-[15px] leading-relaxed text-[#D1D5DB]">
                      {kidlearn.shortDescription}
                    </p>

                    {/* Interactive Feature Switcher */}
                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2" role="tablist" aria-label="KidLearn capabilities">
                        {["Core Subjects", "Languages", "Brain Games", "Progress"].map((tab, idx) => (
                          <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={kidlearnFeatureIdx === idx}
                            onClick={() => setKidlearnFeatureIdx(idx)}
                            className={cn(
                              "min-h-9 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                              kidlearnFeatureIdx === idx
                                ? "border-[#65D9E8]/70 bg-[#65D9E8]/18 text-[#65D9E8]"
                                : "border-[#E8EAF0]/14 bg-white/[0.03] text-[#B4BAC6] hover:text-white",
                            )}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                      <p
                        key={kidlearnFeatureIdx}
                        className="mt-3.5 min-h-[3rem] animate-[rise_0.28s_var(--ease-soft)_both] text-[13px] leading-relaxed text-[#B4BAC6]"
                      >
                        {kidlearn.features[kidlearnFeatureIdx === 3 ? 4 : kidlearnFeatureIdx]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#E8EAF0]/12 pt-6">
                    {kidlearn.links?.[0] && (
                      <a
                        href={kidlearn.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6469ff]"
                      >
                        {kidlearn.links[0].label}
                        <span aria-hidden>↗</span>
                      </a>
                    )}
                    <Link
                      href={`/products/${kidlearn.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E8EAF0]/18 px-5 text-sm font-medium text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/50 hover:text-white"
                    >
                      Explore Details
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* STAGE 02: Lumora — Telemetry Split-Pane */}
          {lumora && (
            <article
              data-cursor="project"
              className="group min-w-0 overflow-hidden rounded-3xl border border-[#E8EAF0]/14 bg-gradient-to-br from-[#101420] to-[#171B26] transition-all duration-300 hover:border-[#555BFF]/55 lg:hover:-translate-y-0.5"
            >
              <div className="grid items-stretch lg:grid-cols-[0.76fr_1.24fr]">
                <div className="order-2 flex flex-col justify-between p-6 sm:p-9 lg:order-1 lg:p-10">
                  <div>
                    <ProductIdentity product={lumora} indexLabel="02" />

                    <p className="mt-5 text-[15px] leading-relaxed text-[#D1D5DB]">{lumora.shortDescription}</p>

                    {/* Telemetry Schematic */}
                    <div className="mt-6 rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/80 p-4">
                      <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#65D9E8] uppercase">
                        <span>Battery Telemetry Engine</span>
                        <span>Voltage · Wattage</span>
                      </div>
                      <svg viewBox="0 0 360 44" aria-hidden className="mt-2.5 h-9 w-full">
                        <path
                          d="M4 28 C 44 28, 60 10, 96 14 C 132 18, 154 34, 190 20 C 226 6, 256 26, 294 14 C 322 6, 340 16, 356 12"
                          fill="none"
                          stroke="#555BFF"
                          strokeWidth="2"
                        />
                        <path
                          d="M4 28 C 44 28, 60 10, 96 14 C 132 18, 154 34, 190 20 C 226 6, 256 26, 294 14 C 322 6, 340 16, 356 12"
                          fill="none"
                          stroke="#65D9E8"
                          strokeWidth="2"
                          className="signal-dash"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#E8EAF0]/12 pt-6">
                    {lumora.links?.[0] && (
                      <a
                        href={lumora.links[0].href}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6469ff]"
                      >
                        {lumora.links[0].label}
                      </a>
                    )}
                    <Link
                      href={`/products/${lumora.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E8EAF0]/20 px-5 text-sm font-medium text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/55 hover:text-white"
                    >
                      Explore Details
                    </Link>
                  </div>
                </div>

                <div className="order-1 relative flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(85,91,255,0.14),#080A0F_75%)] p-4 sm:p-6 lg:order-2 lg:p-8">
                  <div
                    aria-hidden
                    className="prism-glow-breathe pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(85,91,255,0.16),transparent_70%)] blur-2xl"
                  />
                  <div
                    data-reveal="ignite"
                    data-parallax-frame=""
                    className="relative aspect-[1024/500] w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                  >
                    <div
                      className="relative size-full transition-transform duration-150 ease-out will-change-transform"
                      style={{ transform: "translate3d(0, var(--parallax-y, 0px), 0)" }}
                    >
                      <Image
                        src={lumora.banner ?? lumora.images[0] ?? "/images/gr-logo.webp"}
                        alt={`${lumora.name} — ${lumora.tagline ?? lumora.category}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-contain transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* STAGE 03 & 04: Asymmetric Duo — Cinema Frame (GR M3U) + Dual-Speaker Stage (TalkBridge) */}
          <div className="grid gap-8 lg:grid-cols-2">
            {grm3u && (
              <article
                data-cursor="project"
                className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#E8EAF0]/14 bg-[#121622] transition-all duration-300 hover:border-[#A477FF]/50 lg:hover:-translate-y-0.5"
              >
                <div>
                  {/* Widescreen Cinema Bezel */}
                  <div
                    data-reveal="ignite"
                    data-parallax-frame=""
                    className="relative m-4 overflow-hidden rounded-2xl border border-white/15 bg-black aspect-[1024/500] shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-colors duration-300 group-hover:border-[#A477FF]/45 sm:m-6"
                  >
                    <div
                      className="relative size-full transition-transform duration-150 ease-out will-change-transform"
                      style={{ transform: "translate3d(0, var(--parallax-y, 0px), 0)" }}
                    >
                      <Image
                        src={grm3u.banner ?? grm3u.images[0] ?? "/images/gr-logo.webp"}
                        alt={`${grm3u.name} — ${grm3u.tagline ?? grm3u.category}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  <div className="px-6 pt-2 pb-6 sm:px-8">
                    <ProductIdentity product={grm3u} indexLabel="03" compact />

                    <p className="mt-4 text-[15px] leading-relaxed text-[#D1D5DB]">{grm3u.shortDescription}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(grm3u.highlights ?? []).slice(2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#A477FF]/30 bg-[#A477FF]/12 px-3 py-1 font-mono text-xs text-[#C4A6FF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 border-t border-[#E8EAF0]/12 px-6 py-5 sm:px-8">
                  {grm3u.links?.[0] && (
                    <a
                      href={grm3u.links[0].href}
                      className="inline-flex min-h-11 items-center rounded-full bg-white/[0.1] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A477FF] hover:text-black"
                    >
                      {grm3u.links[0].label}
                    </a>
                  )}
                  <Link
                    href={`/products/${grm3u.slug}`}
                    className="inline-flex min-h-11 items-center px-2 font-mono text-xs tracking-wider text-[#B4BAC6] uppercase transition-colors hover:text-white"
                  >
                    Details →
                  </Link>
                </div>
              </article>
            )}

            {talkbridge && (
              <article
                data-cursor="project"
                className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#E8EAF0]/14 bg-[#171B26] transition-all duration-300 hover:border-[#65D9E8]/50 lg:hover:-translate-y-0.5"
              >
                <div>
                  <div className="px-6 pt-6 sm:px-8 sm:pt-8">
                    <ProductIdentity product={talkbridge} indexLabel="04" compact />

                    <p className="mt-4 text-[15px] leading-relaxed text-[#D1D5DB]">{talkbridge.shortDescription}</p>

                    {/* Dual-Speaker Split Visual Indicator */}
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/80 p-3.5">
                        <span className="font-mono text-[11px] text-[#65D9E8] uppercase">On-Device Whisper</span>
                        <p className="mt-1 text-sm text-[#E8EAF0]/90">Offline Neural Speech</p>
                      </div>
                      <div className="rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/80 p-3.5">
                        <span className="font-mono text-[11px] text-[#65D9E8] uppercase">Zero Cloud Upload</span>
                        <p className="mt-1 text-sm text-[#E8EAF0]/90">100+ Languages &amp; Camera</p>
                      </div>
                    </div>
                  </div>

                  <div
                    data-reveal="ignite"
                    data-parallax-frame=""
                    className="relative mx-4 mt-6 mb-4 overflow-hidden rounded-2xl border border-white/15 bg-[#080A0F] aspect-[1024/500] shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-colors duration-300 group-hover:border-[#65D9E8]/45 sm:mx-6"
                  >
                    <div
                      className="relative size-full transition-transform duration-150 ease-out will-change-transform"
                      style={{ transform: "translate3d(0, var(--parallax-y, 0px), 0)" }}
                    >
                      <Image
                        src={talkbridge.banner ?? talkbridge.images[0] ?? "/images/gr-logo.webp"}
                        alt={`${talkbridge.name} — ${talkbridge.tagline ?? talkbridge.category}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 border-t border-[#E8EAF0]/12 px-6 py-5 sm:px-8">
                  {talkbridge.links?.[0] && (
                    <a
                      href={talkbridge.links[0].href}
                      className="inline-flex min-h-11 items-center rounded-full bg-white/[0.1] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#65D9E8] hover:text-black"
                    >
                      {talkbridge.links[0].label}
                    </a>
                  )}
                  <Link
                    href={`/products/${talkbridge.slug}`}
                    className="inline-flex min-h-11 items-center px-2 font-mono text-xs tracking-wider text-[#B4BAC6] uppercase transition-colors hover:text-white"
                  >
                    Details →
                  </Link>
                </div>
              </article>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
