import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { AUTOMATION_TRIGGERS } from "@/lib/automations";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Automations — Admin", path: "/admin/automations" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminAutomationsPage() {
  const db = await getD1Database();
  const rules = db
    ? (await db
        .prepare("SELECT id, name, trigger_event, enabled, timezone FROM automations ORDER BY created_at DESC LIMIT 30")
        .all<{ id: string; name: string; trigger_event: string; enabled: number; timezone: string }>()).results
    : [];

  return (
    <AdminShell
      title="Workflow Automation Engine."
      description="Idempotent trigger-condition-action workflows with execution history and timezone-aware scheduling."
      activePath="/admin/automations"
    >
      {() => (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
            <p className="font-mono text-xs text-[#65D9E8] uppercase">Supported Triggers</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {AUTOMATION_TRIGGERS.map((t) => (
                <span key={t} className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F] px-3 py-1 font-mono text-xs text-[#E8EAF0]/80">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
            <h2 className="font-display text-xl font-bold text-white">Configured Workflows ({rules.length})</h2>
            {rules.length === 0 ? (
              <p className="mt-3 text-sm text-[#E8EAF0]/65">No automation workflows configured in D1 yet.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {rules.map((r) => (
                  <li key={r.id} className="flex items-center justify-between rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 text-sm">
                    <span className="font-semibold text-white">{r.name}</span>
                    <span className="font-mono text-xs text-[#65D9E8]">
                      {r.trigger_event} · {r.enabled ? "Enabled" : "Paused"} ({r.timezone})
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
