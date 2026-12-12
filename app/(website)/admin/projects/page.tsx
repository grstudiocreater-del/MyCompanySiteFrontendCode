import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { formatCurrencyCents } from "@/lib/finance";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Projects — Admin", path: "/admin/projects" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const db = await getD1Database();
  const projects = db
    ? (await db
        .prepare("SELECT id, client_id, name, status, priority, budget_cents, currency, deadline_at FROM projects ORDER BY updated_at DESC LIMIT 30")
        .all<{ id: string; client_id: string; name: string; status: string; priority: string; budget_cents: number | null; currency: string; deadline_at: string | null }>()).results
    : [];

  return (
    <AdminShell
      title="Project Delivery Management."
      description="Track active projects, milestones, task dependencies, and team deadlines."
      activePath="/admin/projects"
    >
      {() => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Projects ({projects.length})</h2>
          {projects.length === 0 ? (
            <p className="mt-3 text-sm text-[#E8EAF0]/65">No projects recorded yet.</p>
          ) : (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white">{p.name}</span>
                    <span className="rounded-full border border-[#65D9E8]/35 px-2.5 py-0.5 font-mono text-[10px] text-[#65D9E8] uppercase">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#E8EAF0]/60">
                    Priority: {p.priority} · Budget: {p.budget_cents ? formatCurrencyCents(p.budget_cents, p.currency) : "TBD"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
