import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { formatCurrencyCents } from "@/lib/finance";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Proposals — Admin",
    description: "Private GR Studio Creator proposal management.",
    path: "/admin/proposals",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminProposalsPage() {
  const db = await getD1Database();
  const rows = db
    ? (await db
        .prepare("SELECT id, title, version, status, budget_cents, currency, expires_at FROM proposals ORDER BY created_at DESC LIMIT 25")
        .all<{ id: string; title: string; version: number; status: string; budget_cents: number | null; currency: string; expires_at: string | null }>()).results
    : [];

  return (
    <AdminShell
      title="Proposal Management."
      description="Draft, version, approve, and track client proposals."
      activePath="/admin/proposals"
    >
      {() => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Proposals ({rows.length})</h2>
          {rows.length === 0 ? (
            <p className="mt-3 text-sm text-[#E8EAF0]/65">No proposals stored yet.</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {rows.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-4 text-sm">
                  <div>
                    <p className="font-semibold text-white">{p.title} (v{p.version})</p>
                    <p className="font-mono text-xs text-[#E8EAF0]/55">Status: {p.status}</p>
                  </div>
                  <span className="font-mono text-xs text-[#65D9E8]">
                    {p.budget_cents ? formatCurrencyCents(p.budget_cents, p.currency) : "Custom"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </AdminShell>
  );
}
