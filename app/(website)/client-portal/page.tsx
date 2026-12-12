import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PORTAL_INTEGRATION_REQUIREMENTS } from "@/lib/portal";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Client Portal",
    description: "Private client project portal for milestones, approvals, documents, invoices, and support.",
    path: "/client-portal",
  }),
  robots: { index: false, follow: false },
};

const plannedModules = [
  { title: "Projects & Progress", detail: "Active and completed engagements with milestone completion tracking." },
  { title: "Milestones & Tasks", detail: "Sprint deliverables, status updates, and pending client sign-offs." },
  { title: "Documents & Meeting Notes", detail: "Architecture specs, contracts, and weekly sync summaries via signed R2 URLs." },
  { title: "Invoices & Support", detail: "Milestone billing records and direct project support requests." },
] as const;

export default function ClientPortalPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Private Client Workspace"
        title="Client Project Portal."
        description="Dedicated workspace for active clients to track milestones, review deliverables, approve releases, and access project documents."
      />

      <section aria-label="Client portal access and architecture" className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Login Gate (Honest Integration State) */}
          <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 backdrop-blur-md sm:p-8">
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Client Sign-In</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#E8EAF0]">Workspace Authentication</h2>

            <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200/90">
              <strong>Backend Integration Pending:</strong> No authentication provider or D1 database is connected yet, so live client dashboards are disabled rather than displaying simulated data.
            </div>

            <form className="mt-6 space-y-4 opacity-70">
              <div>
                <label htmlFor="portal-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                  Work Email
                </label>
                <input
                  id="portal-email"
                  type="email"
                  disabled
                  placeholder="client@company.com"
                  className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0]"
                />
              </div>
              <div>
                <label htmlFor="portal-code" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                  Access Token / Passcode
                </label>
                <input
                  id="portal-code"
                  type="password"
                  disabled
                  placeholder="••••••••••••"
                  className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0]"
                />
              </div>
              <button
                type="button"
                disabled
                className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#555BFF]/50 px-5 py-2.5 text-sm font-medium text-white"
              >
                Sign In (Requires Backend Auth Setup)
              </button>
            </form>

            <div className="mt-6 border-t border-[#E8EAF0]/10 pt-5 text-sm text-[#E8EAF0]/70">
              Active client needing project updates right now?{" "}
              <Link href="/contact" className="font-medium text-[#65D9E8] underline underline-offset-4">
                Contact our engineering team →
              </Link>
            </div>
          </div>

          {/* Planned Modules & Security Contract */}
          <div className="space-y-6">
            <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Portal Capabilities</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#E8EAF0]">Included Workspace Modules</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {plannedModules.map((mod) => (
                  <div key={mod.title} className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4">
                    <h3 className="font-display text-base font-bold text-[#E8EAF0]">{mod.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E8EAF0]/65">{mod.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Security &amp; Backend Contract</p>
              <ul className="mt-4 space-y-2.5">
                {PORTAL_INTEGRATION_REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E8EAF0]/75 sm:text-sm">
                    <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
