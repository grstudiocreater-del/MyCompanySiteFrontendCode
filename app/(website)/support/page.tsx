import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SupportTicketForm } from "@/components/support/SupportTicketForm";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";
import { faqs, troubleshooting } from "@/data/support";
import { assetExists } from "@/lib/assets";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";
import { cn, stretchedLink } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Support",
  description: "Answers to common questions, troubleshooting steps and ways to get help with our products.",
  path: "/support",
});

export default function SupportPage() {
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName}, I need support with a product.`,
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="GR // Product Support"
        title="How Can We Help?"
        description="Start with the common questions below. If you can't find what you need, get in touch and include as much detail as you can."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Direct Support Email</p>
            <a
              href={`mailto:${brand.email}`}
              className="mt-1 inline-block break-all font-mono text-sm font-medium text-white transition-colors hover:text-[#65D9E8]"
            >
              {brand.email}
            </a>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href="/contact"
            arrow
            className="sheen bg-[#555BFF] bg-none shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
          >
            Contact support
          </Button>
          <Button
            href="#faq"
            variant="secondary"
            className="border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
          >
            Browse FAQ
          </Button>
        </div>
      </PageHeader>

      {/* Product Support Hub */}
      <section aria-labelledby="product-support-title" className="bg-[#080A0F] pt-12 pb-20 sm:pt-16 sm:pb-24">
        <Container>
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              01 // Product Support
            </p>
            <h2
              id="product-support-title"
              className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[#E8EAF0] sm:text-3xl"
            >
              Select a product for details &amp; release links
            </h2>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => {
              const isLive = product.status === "production";
              const iconSrc = assetExists(product.icon) ? product.icon : null;
              return (
                <Reveal as="li" key={product.slug} delay={index * 60}>
                  <div className="group relative flex h-full flex-col rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-[#555BFF]/50 hover:bg-[#171B26]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/55 uppercase">
                        {product.category}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "size-2 rounded-full",
                          isLive ? "bg-[#65D9E8] shadow-[0_0_8px_#65D9E8]" : "bg-[#A477FF]",
                        )}
                      />
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      {iconSrc && (
                        <Image
                          src={iconSrc}
                          alt=""
                          width={36}
                          height={36}
                          loading="lazy"
                          className="size-9 shrink-0 rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F] object-contain p-1"
                        />
                      )}
                      <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
                        {product.name}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/70">{product.shortDescription}</p>

                    <Link
                      href={`/products/${product.slug}`}
                      className={cn(
                        "mt-auto inline-flex min-h-9 items-center gap-1.5 self-start pt-5 font-mono text-xs font-medium tracking-wider text-[#65D9E8] uppercase transition-colors group-hover:text-white",
                        stretchedLink("after:rounded-2xl"),
                      )}
                    >
                      <span>Product details</span>
                      <span className="sr-only">: {product.name}</span>
                      <Icon
                        name="arrow-right"
                        size={14}
                        className="transition-transform duration-150 ease-soft group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Structured Support & Bug Report Form */}
      <section
        id="report"
        aria-labelledby="report-title"
        className="scroll-mt-20 border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-24"
      >
        <Container>
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              02 // Direct Support Ticket
            </p>
            <h2
              id="report-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
            >
              Report an issue or request a feature
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8EAF0]/70">
              Select the app and category below so your message routes directly to our engineering inbox with the right context.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <SupportTicketForm />
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="scroll-mt-20 border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
              02 // FAQ
            </p>
            <h2
              id="faq-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Frequently asked
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E8EAF0]/70 sm:text-lg">
              General questions about our products and how we work.
            </p>
          </Reveal>
          <Reveal>
            <Accordion items={faqs} name="faq" />
          </Reveal>
        </Container>
      </section>

      {/* Troubleshooting */}
      <section
        aria-labelledby="troubleshooting-title"
        className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#A477FF]" />
              03 // Troubleshooting
            </p>
            <h2
              id="troubleshooting-title"
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#E8EAF0] sm:text-5xl"
            >
              Something not working?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E8EAF0]/70 sm:text-lg">
              A few general steps worth trying before you contact us.
            </p>
          </Reveal>
          <Reveal>
            <Accordion items={troubleshooting} name="troubleshooting" />
          </Reveal>
        </Container>
      </section>

      {/* Direct Escalation Card */}
      <section aria-labelledby="support-contact-title" className="border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-[#555BFF]/30 bg-gradient-to-br from-[#171B26] via-[#191E2E] to-[#171B26] p-8 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-12 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-8">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Direct Assistance</p>
                <h2
                  id="support-contact-title"
                  className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-4xl"
                >
                  Still need help?
                </h2>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-[#E8EAF0]/75">
                  Tell us which product you&apos;re using, what you expected to happen and what happened instead.
                  Screenshots help too.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 lg:mt-0 lg:items-end">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    href="/contact"
                    size="lg"
                    arrow
                    className="sheen bg-[#555BFF] bg-none shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
                  >
                    Send a message
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center rounded-full border border-[#E8EAF0]/20 bg-white/[0.04] px-6 text-[15px] font-medium text-[#E8EAF0] transition-all hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
                  >
                    WhatsApp Support
                  </a>
                </div>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#E8EAF0]/70 transition-colors hover:text-[#65D9E8]"
                >
                  <Icon name="mail" size={15} />
                  {brand.email}
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
