import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Security & Trust Center",
  description:
    "Overview of GR Studio Creator's verified security practices, API protections, infrastructure, privacy, and responsible disclosure process.",
  path: "/trust",
});

const practices = [
  {
    title: "API Security & Input Validation",
    points: [
      "Shared client-server input normalization and strict payload length limits.",
      "Per-IP rate limiting on public API routes (/api/contact, /api/demo, /api/assistant).",
      "Non-autofillable honeypot spam defense and zero arbitrary external URL proxying.",
    ],
  },
  {
    title: "Credential & Secret Hygiene",
    points: [
      "API keys (such as RESEND_API_KEY and GEMINI_API_KEY) are stored strictly in encrypted server secrets.",
      "Zero private keys are exposed in NEXT_PUBLIC_* environment variables or client JavaScript bundles.",
    ],
  },
  {
    title: "Infrastructure & HTTP Hardening",
    points: [
      "Hosted on Cloudflare Workers edge runtime with HTTPS encryption in transit.",
      "Security headers enabled site-wide: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy.",
    ],
  },
  {
    title: "Data Protection & Privacy",
    points: [
      "Analytics tracking avoids collecting PII, passwords, or private form messages.",
      "On-device AI products such as TalkBridge process speech locally without cloud audio uploads.",
    ],
  },
] as const;

export default function TrustCenterPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Security & Trust Center"
        title="Security, Privacy &amp; Engineering Trust."
        description="Transparent documentation of our active security controls, infrastructure boundaries, and responsible vulnerability disclosure process."
      />

      <section aria-label="Security practices" className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-12">
          <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#171B26]/75 p-5 text-sm leading-relaxed text-[#E8EAF0]/80">
            <strong className="font-mono text-xs text-[#65D9E8] uppercase">Transparency Note:</strong>{" "}
            We only publish security controls actively implemented in our architecture. GR Studio Creator does not claim third-party compliance certifications (such as SOC 2 or ISO 27001) that have not been formally audited and obtained.
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {practices.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#E8EAF0]">{item.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E8EAF0]/75">
                      <Icon name="check" size={14} strokeWidth={2.5} className="mt-1 shrink-0 text-[#65D9E8]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Responsible Disclosure</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">Report a Vulnerability</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/75">
                If you discover a security issue on our website or applications, please report it privately with reproduction steps to{" "}
                <a href={`mailto:${brand.email}?subject=Security%20Disclosure`} className="font-mono text-[#65D9E8] underline underline-offset-4">
                  {brand.email}
                </a>
                . Please avoid automated destructive testing or accessing data that does not belong to you.
              </p>
            </div>

            <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Related Documents</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">Policies &amp; Status</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/privacy-policy" className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#E8EAF0] hover:text-white">
                  Privacy Policy →
                </Link>
                <Link href="/terms" className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#E8EAF0] hover:text-white">
                  Terms &amp; Conditions →
                </Link>
                <Link href="/status" className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#E8EAF0] hover:text-white">
                  System Status →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
