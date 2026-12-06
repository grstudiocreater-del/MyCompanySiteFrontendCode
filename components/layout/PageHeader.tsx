import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
  border?: boolean;
};

/**
 * Obsidian Prism editorial header shared by inner pages.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  aside,
  className,
  border = true,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#080A0F]",
        border && "border-b border-[#E8EAF0]/10",
        className,
      )}
    >
      {/* Ambient Obsidian Prism radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-36 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(85,91,255,0.16),rgba(164,119,255,0.08)_45%,transparent_72%)] blur-3xl"
      />
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(232,234,240,0.07)_1px,transparent_0)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_75%_85%_at_75%_0%,black,transparent_75%)] opacity-40"
      />
      {/* Bottom hairline prism accent */}
      {border && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#555BFF]/40 to-transparent"
        />
      )}

      <Container
        className={cn(
          "relative z-10 pt-12 sm:pt-16 lg:pt-20",
          children ? "pb-12 sm:pb-16" : "pb-10 sm:pb-14",
        )}
      >
        <div className={cn("grid gap-8", Boolean(aside) && "lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12")}>
          <div className="max-w-3xl">
            <p className="kinetic-mask inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF] shadow-[0_0_10px_#555BFF]" />
              <span>{eyebrow}</span>
            </p>

            <h1 className="kinetic-mask mt-4 font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-[#E8EAF0] [animation-delay:80ms]">
              {title}
            </h1>

            {description && (
              <p className="kinetic-mask mt-5 max-w-2xl text-base leading-relaxed text-[#E8EAF0]/75 [animation-delay:160ms] sm:text-lg">
                {description}
              </p>
            )}

            {children && (
              <div className="mt-8 animate-[rise_0.6s_var(--ease-soft)_both] [animation-delay:220ms]">
                {children}
              </div>
            )}
          </div>

          {aside && (
            <div className="animate-[rise_0.6s_var(--ease-soft)_both] [animation-delay:200ms]">
              {aside}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
