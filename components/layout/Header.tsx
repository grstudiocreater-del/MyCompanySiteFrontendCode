"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mainNav, primaryCta } from "@/data/navigation";
import { cn, isActivePath } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300",
        "border-b bg-[#09090b]/85 backdrop-blur-xl",
        scrolled
          ? "border-white/[0.12] bg-[#09090b]/95 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          : "border-white/[0.06]",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <Logo />

        {/* Center: Editorial Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-200",
                      active
                        ? "bg-white/[0.08] text-white"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-indigo-400"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Action CTA & Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={primaryCta.href} size="sm" arrow>
              {primaryCta.label}
            </Button>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
