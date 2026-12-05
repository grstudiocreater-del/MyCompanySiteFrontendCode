import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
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
      <svg viewBox="0 0 480 480" role="img" aria-label="An interface card annotated with precise spacing measurements under a magnifying glass" className="group/detail h-auto w-full">
        <defs>
          <pattern id="detail-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0v24" fill="none" stroke="var(--color-line)" strokeWidth="1" />
          </pattern>
          <clipPath id="loupe-clip">
            <circle cx="338" cy="334" r="84" />
          </clipPath>
          <g id="detail-card">
            <rect x="72" y="132" width="320" height="196" rx="24" fill="var(--color-paper)" stroke="var(--color-line-strong)" />
            <circle cx="120" cy="180" r="22" fill="var(--color-accent-soft)" />
            <rect x="156" y="166" width="140" height="12" rx="6" fill="var(--color-ink)" />
            <rect x="156" y="188" width="92" height="9" rx="4.5" fill="var(--color-line-strong)" />
            <rect x="96" y="226" width="272" height="8" rx="4" fill="var(--color-line)" />
            <rect x="96" y="244" width="220" height="8" rx="4" fill="var(--color-line)" />
            <rect x="96" y="274" width="132" height="34" rx="12" fill="var(--color-accent)" />
            <rect x="118" y="288" width="72" height="6" rx="3" fill="white" />
          </g>
        </defs>

        <rect width="480" height="480" rx="36" fill="var(--color-sand)" />
        <rect width="480" height="480" rx="36" fill="url(#detail-grid)" opacity="0.8" />

        <use href="#detail-card" />

        {/* Redlines */}
        <g stroke="var(--color-accent)" strokeWidth="1.5" fill="var(--color-accent)" className="font-mono" fontSize="11">
          <path d="M72 112h24M72 106v12M96 106v12" fill="none" />
          <text x="76" y="100" stroke="none">24</text>
          <path d="M412 132v24M406 132h12M406 156h12" fill="none" />
          <text x="420" y="148" stroke="none">24</text>
          <path d="M96 356h132M96 350v12M228 350v12" fill="none" />
          <text x="148" y="378" stroke="none">132</text>
        </g>

        {/* Loupe: lifts a few pixels on hover — the section's single interaction */}
        <g className="transition-[translate] duration-300 ease-soft group-hover/detail:-translate-x-1 group-hover/detail:-translate-y-1">
          <g clipPath="url(#loupe-clip)">
            <circle cx="338" cy="334" r="84" fill="var(--color-ivory)" />
            {/* Magnified around the button's top-right corner (222, 280) */}
            <g transform="translate(338 334) scale(2.6) translate(-222 -280)">
              <use href="#detail-card" />
            </g>
            <path d="M322.4 349.6 344.5 327.5" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="322.4" cy="349.6" r="3.5" fill="white" />
          </g>
          <circle cx="338" cy="334" r="84" fill="none" stroke="var(--color-ink)" strokeWidth="5" />
          <path d="M398 394l38 38" stroke="var(--color-ink)" strokeWidth="14" strokeLinecap="round" />
          <rect x="300" y="226" width="54" height="22" rx="11" fill="var(--color-ink)" />
          <text x="327" y="241" textAnchor="middle" fill="white" fontSize="11" className="font-mono">
            r 12
          </text>
        </g>
      </svg>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-white/[0.08] bg-[#0c0c10] py-20 sm:py-28">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <h2
              id="about-title"
              className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Built with curiosity. Designed with care.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
              GR Studio Creator is an independent software and digital product studio led by Founder &amp; Lead Engineer
              Govind Rajput. We ship our own Google Play applications alongside production mobile and web systems for
              clients.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-8">
            <Button href="/about" variant="secondary" arrow>
              More about the studio
            </Button>
          </Reveal>
        </div>

        {/* Hairline-divided typographic grid */}
        <ul className="grid border-t border-white/[0.08] sm:grid-cols-2 sm:border-l">
          {principles.map((principle, index) => (
            <Reveal
              as="li"
              key={principle.title}
              delay={index * 60}
              className="border-b border-white/[0.08] py-6 sm:border-r sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-indigo-500/15 text-indigo-400">
                  <Icon name="check" size={14} strokeWidth={2.4} />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{principle.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{principle.description}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
