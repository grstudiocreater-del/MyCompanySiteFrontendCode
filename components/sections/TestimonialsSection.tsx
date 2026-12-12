import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

/**
 * Renders authorized client testimonials on the homepage.
 * Returns null when no verified testimonials are present.
 */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-title"
      className="border-t border-[#E8EAF0]/10 bg-[#0B0E15] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF]" />
            Client Feedback
          </p>
          <h2
            id="testimonials-title"
            className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-5xl"
          >
            Trusted by teams we ship with
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Reveal key={item.id}>
              <article className="flex h-full flex-col justify-between rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 backdrop-blur-md sm:p-8">
                <div>
                  <span className="inline-flex rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-1 font-mono text-[11px] text-[#65D9E8] uppercase">
                    {item.relatedProject}
                  </span>
                  <blockquote className="mt-5 text-base leading-relaxed text-[#E8EAF0]/85">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E8EAF0]/10 pt-5">
                  <div className="flex items-center gap-3">
                    {item.avatarUrl && (
                      <Image
                        src={item.avatarUrl}
                        alt={item.clientName}
                        width={40}
                        height={40}
                        className="size-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-display text-sm font-bold text-white">{item.clientName}</p>
                      <p className="text-xs text-[#E8EAF0]/60">
                        {item.designation}, {item.company}
                      </p>
                    </div>
                  </div>
                  {item.videoUrl && (
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#65D9E8] hover:text-white"
                    >
                      <span>Watch</span>
                      <Icon name="arrow-up-right" size={14} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
