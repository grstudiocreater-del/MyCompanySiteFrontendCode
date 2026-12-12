import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { formatCurrencyCents } from "@/lib/finance";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Business Intelligence — Admin", path: "/admin/analytics/business" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminBusinessAnalyticsPage() {
  const db = await getD1Database();

  const totalLeads = db ? ((await db.prepare("SELECT COUNT(*) as c FROM leads").first<{ c: number }>())?.c ?? 0) : 0;
  const wonLeads = db ? ((await db.prepare("SELECT COUNT(*) as c FROM leads WHERE stage = 'Won'").first<{ c: number }>())?.c ?? 0) : 0;
  const activeProjects = db ? ((await db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'Active'").first<{ c: number }>())?.c ?? 0) : 0;
  const completedProjects = db ? ((await db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'Completed'").first<{ c: number }>())?.c ?? 0) : 0;
  const collected = db ? ((await db.prepare("SELECT COALESCE(SUM(amount_cents), 0) as s FROM payments WHERE verified = 1").first<{ s: number }>())?.s ?? 0) : 0;
  const expenses = db ? ((await db.prepare("SELECT COALESCE(SUM(amount_cents), 0) as s FROM expenses").first<{ s: number }>())?.s ?? 0) : 0;

  const conversionRate = totalLeads > 0 ? `${Math.round((wonLeads / totalLeads) * 100)}%` : "0%";

  return (
    <AdminShell
      title="Business Intelligence."
      description="Real database-backed business, project, and sales metrics (strictly separated from public website traffic)."
      activePath="/admin/analytics/business"
    >
      {({ dbAvailable }) => (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Total Leads", value: dbAvailable ? String(totalLeads) : "—" },
            { label: "Lead Conversion Rate", value: dbAvailable ? conversionRate : "—" },
            { label: "Active / Completed Projects", value: dbAvailable ? `${activeProjects} / ${completedProjects}` : "—" },
            { label: "Verified Revenue", value: dbAvailable ? formatCurrencyCents(collected) : "—" },
            { label: "Operating Expenses", value: dbAvailable ? formatCurrencyCents(expenses) : "—" },
            { label: "Net Operating Result", value: dbAvailable ? formatCurrencyCents(collected - expenses) : "—" },
          ].map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5">
              <p className="font-mono text-[11px] text-[#65D9E8] uppercase">{metric.label}</p>
              <p className="mt-2 font-display text-2xl font-bold text-white">{metric.value}</p>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
