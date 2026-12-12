import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "System Status",
  description: "Live runtime status for GR Studio Creator web services and monitoring integration notes.",
  path: "/status",
});

export const dynamic = "force-dynamic";

export default function StatusPage() {
  const checkedAt = new Date().toISOString();
  const hasContactDelivery = Boolean(
    (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) || process.env.CONTACT_WEBHOOK_URL,
  );

  const checks = [
    {
      name: "Website & Edge Runtime (Cloudflare Workers)",
      status: "Operational",
      detail: "Page rendered dynamically at request time.",
      active: true,
    },
    {
      name: "Contact & Inquiry Delivery (/api/contact)",
      status: hasContactDelivery ? "Configured" : "Not Configured",
      detail: hasContactDelivery
        ? "Server delivery credentials are present."
        : "Email/webhook delivery credentials are not configured.",
      active: hasContactDelivery,
    },
    ...products.map((product) => ({
      name: `${product.name} (${product.status === "production" ? "Google Play Live" : "Closed Testing"})`,
      status: "Not Monitored",
      detail: "External uptime/Play Console telemetry integration not connected.",
      active: false,
    })),
  ];

  return (
    <>
      <PageHeader
        eyebrow="GR // Live Diagnostics"
        title="System Status."
        description="Real-time server check for the GR Studio Creator web platform. We only report verified live checks—no fabricated uptime percentages."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Last Checked (UTC)</p>
            <p className="mt-1 font-mono text-xs text-white">{checkedAt}</p>
          </div>
        }
      />

      <section aria-label="Service status checks" className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-8">
          <div className="space-y-3">
            {checks.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h2 className="font-display text-lg font-bold text-[#E8EAF0]">{item.name}</h2>
                  <p className="mt-1 text-xs text-[#E8EAF0]/65">{item.detail}</p>
                </div>
                <span
                  className={
                    item.active
                      ? "inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300"
                      : "inline-flex w-fit items-center gap-2 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-[#E8EAF0]/65"
                  }
                >
                  <span className={item.active ? "size-1.5 rounded-full bg-emerald-400" : "size-1.5 rounded-full bg-[#E8EAF0]/40"} />
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/60 p-5 text-sm text-[#E8EAF0]/70">
            <p>
              Raw JSON health endpoint available at{" "}
              <Link href="/api/health" className="font-mono text-[#65D9E8] underline underline-offset-4">
                /api/health
              </Link>
              . Connect an external monitor (e.g., Cloudflare Health Checks or Better Stack) to track historical uptime.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
