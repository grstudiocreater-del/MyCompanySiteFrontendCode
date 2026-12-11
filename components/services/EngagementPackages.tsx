import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const packages = [
  {
    id: "mvp-sprint",
    tag: "4 - 6 Weeks",
    title: "Focused MVP Sprint",
    subtitle: "Validate fast and ship a real v1 to users or investors.",
    highlight: false,
    deliverables: [
      "Core user flows & responsive UI implementation",
      "Single-platform mobile (Android/React Native) or Next.js web",
      "Auth, essential API endpoints & database setup",
      "Play Store or Cloudflare / Vercel production launch",
    ],
  },
  {
    id: "full-build",
    tag: "Most Popular",
    title: "Full Product Build",
    subtitle: "End-to-end engineering for production mobile & web platforms.",
    highlight: true,
    deliverables: [
      "Cross-platform mobile (iOS & Android) or full-stack web app",
      "Real-time features, Maps/GPS, or Play Billing / payments",
      "Admin dashboard, analytics & structured error monitoring",
      "Complete store submission, QA & post-launch handoff",
    ],
  },
  {
    id: "retainer",
    tag: "Monthly",
    title: "Engineering Retainer",
    subtitle: "Dedicated senior builder capacity for ongoing product velocity.",
    highlight: false,
    deliverables: [
      "Continuous feature shipping & UI/performance upgrades",
      "OS/SDK upgrades, dependency maintenance & bug fixes",
      "Direct Slack / WhatsApp access to Founder & Lead Engineer",
      "Flexible weekly sprint priorities with zero agency overhead",
    ],
  },
] as const;

/**
 * Engagement model cards for /services with pre-filled /contact inquiry links.
 */
export function EngagementPackages() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {packages.map((pkg) => {
        const subject = `Package Inquiry: ${pkg.title}`;
        const message = [
          `Hi GR Studio Creator,`,
          ``,
          `I'm interested in the "${pkg.title}" (${pkg.tag}) engagement model.`,
          ``,
          `Here is a brief overview of my project:`,
        ].join("\n");
        const href = `/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;

        return (
          <article
            key={pkg.id}
            className={cn(
              "flex h-full flex-col justify-between rounded-[28px] border p-6 backdrop-blur-md transition-colors sm:p-8",
              pkg.highlight
                ? "border-[#555BFF]/60 bg-[#171B26]/95 shadow-[0_24px_70px_rgba(85,91,255,0.18)]"
                : "border-[#E8EAF0]/12 bg-[#171B26]/80 hover:border-[#65D9E8]/40",
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[11px] uppercase",
                    pkg.highlight
                      ? "border-[#65D9E8]/50 bg-[#65D9E8]/15 text-[#65D9E8]"
                      : "border-[#E8EAF0]/15 bg-[#080A0F]/70 text-[#E8EAF0]/75",
                  )}
                >
                  {pkg.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
                {pkg.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/70">{pkg.subtitle}</p>

              <ul className="mt-6 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8EAF0]/80">
                    <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#E8EAF0]/10 pt-5">
              <Link
                href={href}
                className={cn(
                  "flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                  pkg.highlight
                    ? "sheen bg-[#555BFF] text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:-translate-y-0.5 hover:bg-[#6469ff]"
                    : "border border-[#E8EAF0]/18 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]",
                )}
              >
                <span>Request This Package</span>
                <Icon name="arrow-right" size={15} />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
