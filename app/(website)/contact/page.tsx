import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";
import { stretchedLink } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Have an idea, a question or need help with a product? Send us a message.",
  path: "/contact",
});

const tips = [
  "What you're hoping to build or fix",
  "Who it's for and why it matters",
  "Any timing we should know about",
];

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName}, I'd like to discuss a project.`,
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="GR // Start a Conversation"
        title="Let's Talk."
        description="Have an idea worth building, a question about a product, or just want to say hello? Send us a message."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Direct Response</p>
            <p className="mt-1 font-display text-xl font-bold text-white">Founder &amp; Lead Engineer</p>
            <p className="mt-1 font-mono text-[11px] text-[#E8EAF0]/60">Govind Rajput</p>
          </div>
        }
      />

      <section aria-label="Contact options" className="bg-[#080A0F] pt-12 pb-20 sm:pt-16 sm:pb-28">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.35fr] lg:gap-12">
          <aside className="space-y-5">
            {/* Email Card */}
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-[#555BFF]/35 bg-[#555BFF]/15 text-[#65D9E8]">
                  <Icon name="mail" size={18} />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Email</p>
                  <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#E8EAF0]">Email us</h2>
                </div>
              </div>
              <a
                href={`mailto:${brand.email}`}
                className="mt-4 inline-block break-all font-mono text-sm text-[#E8EAF0] underline decoration-[#E8EAF0]/25 underline-offset-4 transition-colors hover:text-[#65D9E8]"
              >
                {brand.email}
              </a>
            </div>

            {/* WhatsApp Direct Card */}
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-[#65D9E8]/35 bg-[#65D9E8]/10 text-[#65D9E8]">
                  <Icon name="arrow-up-right" size={18} />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Direct Messaging</p>
                  <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#E8EAF0]">WhatsApp</h2>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-[#E8EAF0] underline decoration-[#E8EAF0]/25 underline-offset-4 transition-colors hover:text-[#65D9E8]"
              >
                <span>+91 6283741105</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            </div>

            {/* Helpful to include */}
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/65 p-6 backdrop-blur-md">
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#E8EAF0]">Helpful to include</h2>
              <ul className="mt-4 space-y-3">
                {tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-sm leading-relaxed text-[#E8EAF0]/75">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#555BFF]/20 text-[#65D9E8]">
                      <Icon name="check" size={11} strokeWidth={2.6} />
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support shortcut */}
            <div className="group relative flex items-center justify-between gap-4 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/65 p-6 transition-colors duration-200 hover:border-[#555BFF]/50 hover:bg-[#171B26]">
              <div>
                <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#E8EAF0]">
                  <Link href="/support" className={stretchedLink("after:rounded-2xl")}>
                    Need product help?
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-[#E8EAF0]/65">Check the support page first.</p>
              </div>
              <Icon
                name="arrow-right"
                size={18}
                className="shrink-0 text-[#E8EAF0]/55 transition-[transform,color] duration-150 ease-soft group-hover:translate-x-1 group-hover:text-[#65D9E8]"
              />
            </div>
          </aside>

          <Suspense fallback={<div className="min-h-[440px] rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-8" />}>
            <ContactForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
