import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Reports — Admin", path: "/admin/reports" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  return (
    <AdminShell
      title="Report Generation."
      description="Export CSV reports backed strictly by actual stored Cloudflare D1 records."
      activePath="/admin/reports"
    >
      {({ dbAvailable }) => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Available Exports</h2>
          <p className="mt-2 text-sm text-[#E8EAF0]/70">
            CSV exports include formula-injection protection and require an active administrator session.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={dbAvailable ? "/api/admin/reports/export?type=leads" : "#"}
              aria-disabled={!dbAvailable}
              className="rounded-full border border-[#555BFF]/40 bg-[#555BFF]/15 px-5 py-2 font-mono text-xs text-white hover:bg-[#555BFF]/25"
            >
              Export Leads CSV
            </a>
            <a
              href={dbAvailable ? "/api/admin/reports/export?type=projects" : "#"}
              aria-disabled={!dbAvailable}
              className="rounded-full border border-[#65D9E8]/40 bg-[#65D9E8]/10 px-5 py-2 font-mono text-xs text-[#65D9E8] hover:bg-[#65D9E8]/20"
            >
              Export Projects CSV
            </a>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
