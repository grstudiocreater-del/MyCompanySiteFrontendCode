import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { legalNav, mainNav } from "@/data/navigation";
import { brand } from "@/lib/brand";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">{title}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  );
}

const linkClass =
  "inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 py-1 text-[15px] text-white/70 transition-[color,transform] duration-150 ease-soft hover:translate-x-1 hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#09090b] text-white">
      {/* Subtle top indigo glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" />

      <Container className="relative pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg">
              <span className="relative block size-9 shrink-0">
                <Image
                  src="/images/gr-logo.webp"
                  alt=""
                  width={36}
                  height={36}
                  className="size-full object-contain"
                />
              </span>
              <span className="font-display text-[1.35rem] font-bold tracking-[-0.03em] text-white">
                GR Studio <span className="text-indigo-400">Creator</span>
              </span>
            </Link>

            <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">{brand.tagline}</p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-400" />
              Available for New Projects
            </div>
          </div>

          <FooterColumn title="Navigate">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/updates" className={linkClass}>
                Updates
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Legal">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Connect">
            <li>
              <a href={`mailto:${brand.email}`} className={`${linkClass} group break-all`}>
                <Icon name="mail" size={16} className="shrink-0 text-indigo-400" />
                {brand.email}
              </a>
            </li>
            <li className="mt-3">
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                Send a Message
                <Icon
                  name="arrow-up-right"
                  size={15}
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </li>
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.08] pt-8 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
            Mobile Apps • Web Platforms • Digital Products
          </p>
        </div>
      </Container>
    </footer>
  );
}
