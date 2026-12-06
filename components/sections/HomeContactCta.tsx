import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/brand";

export function HomeContactCta() {
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName}, I'd like to discuss a project.`,
  )}`;

  return (
    <section
      aria-labelledby="home-cta-title"
      className="border-t border-white/15 bg-gradient-to-br from-[#2323c8] via-[#3434ec] to-[#4338ca] py-20 text-white sm:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-cyan-200 uppercase">
                07 — Start a Project
              </p>
              <h2
                id="home-cta-title"
                className="mt-4 font-display text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
              >
                Ready to build your next Android app or web platform?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
                Share your product goals or technical requirements. You&apos;ll hear directly from Founder &amp; Lead
                Engineer Govind Rajput via email or WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
              <Button href="/contact" variant="inverse" size="lg" arrow>
                Get in Touch
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6 text-sm text-indigo-100">
            <span>
              Email:{" "}
              <a
                href={`mailto:${brand.email}`}
                className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {brand.email}
              </a>
            </span>
            <span className="font-mono text-xs text-cyan-200 uppercase">
              Android • React Native • Next.js • APIs
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
