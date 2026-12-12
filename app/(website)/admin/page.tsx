import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({
    title: "GR Studio Command Center",
    description: "Private internal operations workspace for GR Studio Creator.",
    path: "/admin",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminCommandCenterPage() {
  const db = await getD1Database();
  const leadCount = db ? ((await db.prepare("SELECT COUNT(*) as c FROM leads").first<{ c: number }>())?.c ?? 0) : 0;
  const projectCount = db ? ((await db.prepare("SELECT COUNT(*) as c FROM projects").first<{ c: number }>())?.c ?? 0) : 0;
  const invoiceCount = db ? ((await db.prepare("SELECT COUNT(*) as c FROM invoices").first<{ c: number }>())?.c ?? 0) : 0;

  return (
    <AdminShell
      title="GR Studio Command Center."
      description="Centralized internal operations for CRM, project delivery, finance, automations, and AI assistance."
      activePath="/admin"
    >
      {({ dbAvailable }) => (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "CRM Leads", value: dbAvailable ? String(leadCount) : "D1 Required", href: "/admin/crm" },
              { label: "Projects", value: dbAvailable ? String(projectCount) : "D1 Required", href: "/admin/projects" },
              { label: "Invoices", value: dbAvailable ? String(invoiceCount) : "D1 Required", href: "/admin/finance" },
            ].map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5 transition-colors hover:border-[#555BFF]/50"
              >
                <p className="font-mono text-[11px] text-[#65D9E8] uppercase">{stat.label}</p>
                <p className="mt-2 font-display text-2xl font-bold text-white">{stat.value}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
