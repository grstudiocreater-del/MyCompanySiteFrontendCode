import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/brand";

type InnerClosingCtaProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

/**
 * Obsidian Prism closing CTA for inner pages, matching the homepage ClosingCta
 * visual language without modifying homepage components.
 */
export function InnerClosingCta({
  eyebrow = "GR // Start a Conversation",
  title = "HAVE AN IDEA WORTH BUILDING?",
  description = "Share your product goals or engineering requirements. You'll hear directly from Founder & Lead Engineer Govind Rajput.",
}: InnerClosingCtaProps) {
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName}, I'd like to discuss a project.`,
  )}`;

  return (
    <section
      aria-labelledby="inner-cta-title"
      className="relative overflow-hidden border-t border-[#E8EAF0]/10 bg-[#080A0F] py-20 text-white sm:py-28"
    >
      {/* Atmospheric Horizon Arc */}
      <div
        aria-hidden
        className="horizon-sweep pointer-events-none absolute inset-x-0 bottom-0 h-[400px] bg-[radial-gradient(ellipse_75%_80%_at_50%_100%,rgba(85,91,255,0.32),rgba(164,119,255,0.14)_40%,rgba(101,217,232,0.08)_58%,transparent_76%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-px left-1/2 h-px w-[min(92vw,840px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#65D9E8]/80 to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-4xl rounded-3xl border border-[#E8EAF0]/14 bg-[#171B26]/75 px-6 py-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-12 sm:py-16">
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
            {eyebrow}
          </p>

          <h2
            id="inner-cta-title"
            className="mx-auto mt-4 max-w-3xl font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#E8EAF0]/75 sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button
              href="/contact"
              size="lg"
              arrow
              className="sheen w-full bg-[#555BFF] bg-none shadow-[0_0_28px_rgba(85,91,255,0.45)] hover:bg-[#6469ff] hover:shadow-[0_0_36px_rgba(85,91,255,0.65)] active:scale-[0.98] sm:w-auto"
            >
              Start a Project
            </Button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 w-full items-center justify-center rounded-full border border-[#E8EAF0]/22 bg-white/[0.04] px-6 text-[15px] font-semibold text-[#E8EAF0] transition-all hover:border-[#65D9E8]/60 hover:bg-white/[0.09] hover:text-white active:scale-[0.98] sm:w-auto"
            >
              WhatsApp: +91 6283741105
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#E8EAF0]/12 pt-6 font-mono text-xs text-[#E8EAF0]/65">
            <a href={`mailto:${brand.email}`} className="transition-colors hover:text-[#65D9E8]">
              {brand.email}
            </a>
            <span aria-hidden className="text-[#E8EAF0]/25">
              /
            </span>
            <span>Direct Founder Response</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

