import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "basic-care",
    name: "Basic Care",
    badge: "Essential Stability",
    highlight: false,
    responseTarget: "Configurable (Standard business-hours triage)",
    included: [
      "Bug fixes for existing production features",
      "Basic uptime & error log monitoring",
      "Maintenance support & dependency checks",
    ],
    exclusions: "New feature builds, major OS/framework rewrites, and 24/7 on-call coverage.",
  },
  {
    id: "growth-care",
    name: "Growth Care",
    badge: "Recommended",
    highlight: true,
    responseTarget: "Configurable (Prioritized business-day response)",
    included: [
      "Regular framework, SDK & OS compatibility updates",
      "Performance optimization & Core Web Vitals tuning",
      "Security patching & vulnerability maintenance",
      "Technical support for product & engineering questions",
    ],
    exclusions: "Large net-new modules outside agreed monthly hours.",
  },
  {
    id: "dedicated-engineering",
    name: "Dedicated Engineering",
    badge: "Full Partnership",
    highlight: false,
    responseTarget: "Configurable (Priority channel & sprint cadence)",
    included: [
      "Priority support across mobile, web & backend",
      "Ongoing feature development & roadmap execution",
      "Dedicated engineering assistance for your team",
      "Continuous improvements, refactoring & release prep",
    ],
    exclusions: "Third-party cloud/API infrastructure billing remains client-owned.",
  },
] as const;

/**
 * Configurable maintenance and support plans for /services.
 */
export function MaintenancePlans() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const subject = `Maintenance Proposal Request: ${plan.name}`;
          const message = [
            `Hi GR Studio Creator,`,
            ``,
            `We'd like a custom maintenance proposal for the "${plan.name}" plan.`,
            `Product / Platform details:`,
          ].join("\n");
          const href = `/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;

          return (
            <article
              key={plan.id}
              className={cn(
                "flex h-full flex-col justify-between rounded-[28px] border p-6 backdrop-blur-md sm:p-8",
                plan.highlight
                  ? "border-[#65D9E8]/55 bg-[#171B26]/95 shadow-[0_24px_70px_rgba(101,217,232,0.12)]"
                  : "border-[#E8EAF0]/12 bg-[#171B26]/80",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-[11px] uppercase",
                      plan.highlight
                        ? "border-[#65D9E8]/50 bg-[#65D9E8]/15 text-[#65D9E8]"
                        : "border-[#E8EAF0]/15 bg-[#080A0F]/70 text-[#E8EAF0]/75",
                    )}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#E8EAF0]">{plan.name}</h3>
                <p className="mt-2 font-mono text-xs text-[#65D9E8]">
                  Response Target: {plan.responseTarget}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E8EAF0]/10 pt-5">
                  {plan.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8EAF0]/80">
                      <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/65 p-3.5 text-xs leading-relaxed text-[#E8EAF0]/60">
                  <strong className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/75 uppercase">
                    Limitations &amp; Exclusions:
                  </strong>{" "}
                  {plan.exclusions}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E8EAF0]/10 pt-5">
                <Link
                  href={href}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                    plan.highlight
                      ? "sheen bg-[#555BFF] text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:-translate-y-0.5 hover:bg-[#6469ff]"
                      : "border border-[#E8EAF0]/18 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]",
                  )}
                >
                  <span>Request Maintenance Proposal</span>
                  <Icon name="arrow-right" size={15} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/70">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-[#E8EAF0]/10 font-mono text-[11px] tracking-wider text-[#E8EAF0]/60 uppercase">
            <tr>
              <th className="px-5 py-3.5">Capability</th>
              <th className="px-5 py-3.5">Basic Care</th>
              <th className="px-5 py-3.5 text-[#65D9E8]">Growth Care</th>
              <th className="px-5 py-3.5">Dedicated Engineering</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8EAF0]/10 text-[#E8EAF0]/80">
            <tr>
              <td className="px-5 py-3 font-medium">Bug Fixes &amp; Monitoring</td>
              <td className="px-5 py-3">Included</td>
              <td className="px-5 py-3">Included</td>
              <td className="px-5 py-3">Included</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium">Performance &amp; Security Updates</td>
              <td className="px-5 py-3 text-[#E8EAF0]/45">Optional</td>
              <td className="px-5 py-3">Included</td>
              <td className="px-5 py-3">Included</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium">Ongoing Feature Development</td>
              <td className="px-5 py-3 text-[#E8EAF0]/45">Excluded</td>
              <td className="px-5 py-3 text-[#E8EAF0]/60">Minor enhancements</td>
              <td className="px-5 py-3">Included</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium">Pricing &amp; SLA</td>
              <td className="px-5 py-3">Custom proposal</td>
              <td className="px-5 py-3">Custom proposal</td>
              <td className="px-5 py-3">Custom proposal</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
