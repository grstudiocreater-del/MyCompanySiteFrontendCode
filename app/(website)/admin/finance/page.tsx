import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { formatCurrencyCents } from "@/lib/finance";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Finance — Admin", path: "/admin/finance" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminFinancePage() {
  const db = await getD1Database();
  const invoices = db
    ? (await db
        .prepare("SELECT id, invoice_number, status, total_cents, currency, due_date FROM invoices ORDER BY created_at DESC LIMIT 30")
        .all<{ id: string; invoice_number: string; status: string; total_cents: number; currency: string; due_date: string }>()).results
    : [];

  const verifiedPaid = db
    ? ((await db.prepare("SELECT COALESCE(SUM(amount_cents), 0) as total FROM payments WHERE verified = 1").first<{ total: number }>())?.total ?? 0)
    : 0;

  const expensesTotal = db
    ? ((await db.prepare("SELECT COALESCE(SUM(amount_cents), 0) as total FROM expenses").first<{ total: number }>())?.total ?? 0)
    : 0;

  return (
    <AdminShell
      title="Financial Management."
      description="Server-calculated invoices, verified payment tracking, business expenses, and profitability."
      activePath="/admin/finance"
    >
      {({ dbAvailable }) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5">
              <p className="font-mono text-[11px] text-[#65D9E8] uppercase">Collected (Verified)</p>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                {dbAvailable ? formatCurrencyCents(verifiedPaid) : "—"}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5">
              <p className="font-mono text-[11px] text-[#A477FF] uppercase">Operating Expenses</p>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                {dbAvailable ? formatCurrencyCents(expensesTotal) : "—"}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5">
              <p className="font-mono text-[11px] text-[#E8EAF0]/65 uppercase">Net Position</p>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                {dbAvailable ? formatCurrencyCents(verifiedPaid - expensesTotal) : "—"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
            <h2 className="font-display text-xl font-bold text-white">Invoices ({invoices.length})</h2>
            {invoices.length === 0 ? (
              <p className="mt-3 text-sm text-[#E8EAF0]/65">No invoices recorded yet.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {invoices.map((inv) => (
                  <li key={inv.id} className="flex items-center justify-between rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 text-sm">
                    <span className="font-mono text-white">{inv.invoice_number}</span>
                    <span className="font-mono text-xs text-[#65D9E8]">
                      {formatCurrencyCents(inv.total_cents, inv.currency)} · {inv.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
