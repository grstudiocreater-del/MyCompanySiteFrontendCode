import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { principles } from "@/data/company";

/**
 * "Attention to detail" illustration: an interface card annotated with
 * spacing redlines, and a loupe magnifying a corner radius.
 * The loupe lifts slightly on hover.
 */
export function DetailVisual({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 480 480"
        role="img"
        aria-label="An interface card annotated with precise spacing measurements under a magnifying glass"
        className="group/detail h-auto w-full rounded-[36px] border border-[#E8EAF0]/12 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        <defs>
          <pattern id="detail-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0v24" fill="none" stroke="rgba(232,234,240,0.07)" strokeWidth="1" />
          </pattern>
          <clipPath id="loupe-clip">
            <circle cx="338" cy="334" r="84" />
          </clipPath>
          <g id="detail-card">
            <rect x="72" y="132" width="320" height="196" rx="24" fill="#171B26" stroke="rgba(232,234,240,0.16)" />
            <circle cx="120" cy="180" r="22" fill="rgba(85,91,255,0.22)" stroke="#555BFF" strokeOpacity="0.5" />
            <rect x="156" y="166" width="140" height="12" rx="6" fill="#E8EAF0" />
            <rect x="156" y="188" width="92" height="9" rx="4.5" fill="rgba(232,234,240,0.28)" />
            <rect x="96" y="226" width="272" height="8" rx="4" fill="rgba(232,234,240,0.12)" />
            <rect x="96" y="244" width="220" height="8" rx="4" fill="rgba(232,234,240,0.12)" />
            <rect x="96" y="274" width="132" height="34" rx="12" fill="#555BFF" />
            <rect x="118" y="288" width="72" height="6" rx="3" fill="#E8EAF0" />
          </g>
        </defs>

        <rect width="480" height="480" rx="36" fill="#080A0F" />
        <rect width="480" height="480" rx="36" fill="url(#detail-grid)" opacity="0.9" />

        <use href="#detail-card" />

        {/* Redlines */}
        <g stroke="#65D9E8" strokeWidth="1.5" fill="#65D9E8" className="font-mono" fontSize="11">
          <path d="M72 112h24M72 106v12M96 106v12" fill="none" />
          <text x="76" y="100" stroke="none">24</text>
          <path d="M412 132v24M406 132h12M406 156h12" fill="none" />
          <text x="420" y="148" stroke="none">24</text>
          <path d="M96 356h132M96 350v12M228 350v12" fill="none" />
          <text x="148" y="378" stroke="none">132</text>
        </g>

        {/* Loupe: lifts a few pixels on hover */}
        <g className="transition-[translate] duration-300 ease-soft group-hover/detail:-translate-x-1 group-hover/detail:-translate-y-1">
          <g clipPath="url(#loupe-clip)">
            <circle cx="338" cy="334" r="84" fill="#0B0E15" />
            <g transform="translate(338 334) scale(2.6) translate(-222 -280)">
              <use href="#detail-card" />
            </g>
            <path d="M322.4 349.6 344.5 327.5" stroke="#65D9E8" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="322.4" cy="349.6" r="3.5" fill="#65D9E8" />
          </g>
          <circle cx="338" cy="334" r="84" fill="none" stroke="#E8EAF0" strokeWidth="4.5" />
          <path d="M398 394l38 38" stroke="#E8EAF0" strokeWidth="14" strokeLinecap="round" />
          <rect x="300" y="226" width="54" height="22" rx="11" fill="#171B26" stroke="#65D9E8" strokeOpacity="0.6" />
          <text x="327" y="241" textAnchor="middle" fill="#65D9E8" fontSize="11" className="font-mono">
            r 12
          </text>
        </g>
      </svg>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-t border-black/10 bg-[#f5f4ef] py-20 text-[#0b0d14] sm:py-28"
    >
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#2b2be8] uppercase">
              01 — The Studio
            </p>
            <h2
              id="about-title"
              className="mt-4 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-[#0b0d14] sm:text-5xl"
            >
              Built with curiosity. Designed with care.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#3f4451] sm:text-lg">
              GR Studio Creator is an independent software and digital product studio led by Founder &amp; Lead Engineer
              Govind Rajput. We build and ship our own Google Play applications alongside production mobile and web
              systems for clients.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-8">
            <Button
              href="/about"
              arrow
              className="bg-[#0b0d14] text-white shadow-none hover:bg-[#2b2be8] focus-visible:outline-[#0b0d14]"
            >
              More about the studio
            </Button>
          </Reveal>
        </div>

        {/* Hairline-divided numbered manifesto */}
        <ol className="divide-y divide-black/10 border-y border-black/10">
          {principles.map((principle, index) => (
            <Reveal
              as="li"
              key={principle.title}
              delay={index * 60}
              className="group grid gap-2 py-6 sm:grid-cols-[3.5rem_1fr] sm:items-baseline sm:gap-4"
            >
              <span className="font-mono text-xs font-semibold text-[#ea580c]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0b0d14]">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#4b5160]">{principle.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
