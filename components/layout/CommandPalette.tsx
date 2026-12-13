"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { clientProjects } from "@/data/clientProjects";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

type PaletteItem = {
  id: string;
  group: "Pages" | "Apps" | "Services" | "Client Work";
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
};

const staticPages: PaletteItem[] = [
  { id: "page-home", group: "Pages", title: "Home", subtitle: "Studio overview & flagship releases", href: "/", keywords: "home studio" },
  { id: "page-products", group: "Pages", title: "Products", subtitle: "All Google Play apps & closed-testing tracks", href: "/products", keywords: "apps play store" },
  { id: "page-portfolio", group: "Pages", title: "Portfolio", subtitle: "Studio IP & client engineering work", href: "/portfolio", keywords: "projects work" },
  { id: "page-services", group: "Pages", title: "Services", subtitle: "Mobile, web, backend & UI engineering", href: "/services", keywords: "hire build" },
  { id: "page-estimator", group: "Pages", title: "Project Scope & Quote Planner", subtitle: "Configure scope, timeline & request quote", href: "/project-estimator", keywords: "estimate quote budget scope" },
  { id: "page-assistant", group: "Pages", title: "AI Project Assistant", subtitle: "Convert ideas into structured requirements", href: "/project-assistant", keywords: "ai assistant requirements" },
  { id: "page-ui-gen", group: "Pages", title: "AI UI Generator", subtitle: "Generate interactive UI concepts from ideas", href: "/ai-ui-generator", keywords: "ai ui generator prototype design" },
  { id: "page-lab", group: "Pages", title: "Engineering Lab", subtitle: "Experiments, code patterns & live demos", href: "/lab", keywords: "lab experiments prototypes" },
  { id: "page-oss", group: "Pages", title: "Open Source", subtitle: "Public GitHub repositories", href: "/open-source", keywords: "github open source repos" },
  { id: "page-arch", group: "Pages", title: "Architecture Explorer", subtitle: "Interactive system design diagrams", href: "/architecture", keywords: "architecture diagram microservices" },
  { id: "page-playground", group: "Pages", title: "API Playground", subtitle: "Test sandboxed demo API endpoints", href: "/api-playground", keywords: "api playground rest json" },
  { id: "page-onboarding", group: "Pages", title: "Client Onboarding", subtitle: "8-step project kickoff wizard", href: "/onboarding", keywords: "onboarding kickoff wizard" },
  { id: "page-careers", group: "Pages", title: "Careers & Collaboration", subtitle: "Roles, internships & freelance", href: "/careers", keywords: "careers jobs intern freelance" },
  { id: "page-referral", group: "Pages", title: "Referral Program", subtitle: "Refer a client project", href: "/referral", keywords: "referral partner" },
  { id: "page-trust", group: "Pages", title: "Security & Trust Center", subtitle: "Security practices & disclosure", href: "/trust", keywords: "security trust privacy disclosure" },
  { id: "page-feedback", group: "Pages", title: "Feedback & Roadmap", subtitle: "Suggest features & track app roadmaps", href: "/feedback", keywords: "feedback roadmap vote bug" },
  { id: "page-insights", group: "Pages", title: "Engineering Insights", subtitle: "Architecture & technical notes", href: "/insights", keywords: "blog articles engineering" },
  { id: "page-status", group: "Pages", title: "System Status", subtitle: "Live runtime & delivery health", href: "/status", keywords: "status health uptime" },
  { id: "page-portal", group: "Pages", title: "Client Portal", subtitle: "Private client project workspace", href: "/client-portal", keywords: "client portal login" },
  { id: "page-updates", group: "Pages", title: "Updates & Changelog", subtitle: "Release notes for GR Studio apps", href: "/updates", keywords: "changelog releases versions" },
  { id: "page-support", group: "Pages", title: "Support & Bug Report", subtitle: "FAQs, troubleshooting & support tickets", href: "/support", keywords: "help bug ticket faq" },
  { id: "page-about", group: "Pages", title: "About", subtitle: "Govind Rajput & GR Studio Creator", href: "/about", keywords: "founder company" },
  { id: "page-contact", group: "Pages", title: "Contact", subtitle: "Send a direct inquiry", href: "/contact", keywords: "email message whatsapp" },
];

const allItems: PaletteItem[] = [
  ...staticPages,
  ...products.map((p) => ({
    id: `app-${p.slug}`,
    group: "Apps" as const,
    title: p.name,
    subtitle: `${p.category} · ${p.status === "production" ? "Play Store Live" : "Closed Testing"}`,
    href: `/products/${p.slug}`,
    keywords: `${p.tagline} ${p.packageId ?? ""} ${p.highlights?.join(" ") ?? ""}`,
  })),
  ...services.map((s) => ({
    id: `svc-${s.id}`,
    group: "Services" as const,
    title: s.title,
    subtitle: s.description,
    href: `/services#${s.id}`,
    keywords: s.included?.join(" ") ?? "",
  })),
  ...clientProjects.map((c) => ({
    id: `client-${c.slug}`,
    group: "Client Work" as const,
    title: c.title,
    subtitle: `${c.subtitle} (${c.platforms.join(", ")})`,
    href: `/portfolio/${c.slug}`,
    keywords: `${c.stack.join(" ")} ${c.role}`,
  })),
];

/**
 * Global Ctrl+K / Cmd+K quick-jump command palette.
 */
export function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    function openPalette() {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    }

    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setActiveIndex(0);
          }
          return !prev;
        });
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function onOpenEvent() {
      openPalette();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  function navigateTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-[24px] border border-[#E8EAF0]/15 bg-[#12151F] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E8EAF0]/10 px-4 py-3.5">
          <Icon name="search" size={18} className="shrink-0 text-[#65D9E8]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
                );
              } else if (e.key === "Enter" && filtered[activeIndex]) {
                e.preventDefault();
                navigateTo(filtered[activeIndex].href);
              }
            }}
            placeholder="Search apps, pages, services, or projects..."
            className="w-full bg-transparent text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md border border-[#E8EAF0]/15 px-2 py-0.5 font-mono text-[11px] text-[#E8EAF0]/60 hover:text-white"
          >
            ESC
          </button>
        </div>

        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[#E8EAF0]/55">
              No matching pages, apps, or projects found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => navigateTo(item.href)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors",
                      active ? "bg-[#555BFF]/20 text-white" : "text-[#E8EAF0]/80 hover:bg-white/[0.04]",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold">{item.title}</p>
                      <p className="truncate text-xs text-[#E8EAF0]/55">{item.subtitle}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#E8EAF0]/12 bg-[#080A0F]/80 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
