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
      className="border-t border-white/[0.08] bg-[#09090b] py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#101018] p-8 sm:p-14 lg:p-16">
            {/* Restrained electric-blue & violet corner glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-28 -right-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(59,59,245,0.22),rgba(124,58,237,0.12)_50%,transparent_72%)] blur-2xl"
            />

            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="home-cta-title"
                  className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl"
                >
                  Ready to build your next mobile app or web platform?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  Share your product goals or technical requirements. We respond directly via email or WhatsApp.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
                <Button href="/contact" size="lg" arrow>
                  Get in Touch
                </Button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 text-[15px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.09]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="relative mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-zinc-400">
              <span>
                Email:{" "}
                <a
                  href={`mailto:${brand.email}`}
                  className="font-medium text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-white"
                >
                  {brand.email}
                </a>
              </span>
              <span>Direct response from Founder &amp; Lead Engineer</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
