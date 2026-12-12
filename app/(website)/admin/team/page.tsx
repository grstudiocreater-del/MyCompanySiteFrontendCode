import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Team & Resources — Admin", path: "/admin/team" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminTeamPage() {
  const db = await getD1Database();
  const members = db
    ? (await db
        .prepare("SELECT id, name, email, role, active FROM users WHERE role IN ('studio_admin', 'team_member') ORDER BY name ASC")
        .all<{ id: string; name: string; email: string; role: string; active: number }>()).results
    : [];

  return (
    <AdminShell
      title="Team &amp; Resource Management."
      description="Team profiles, roles, project assignments, and time tracking records."
      activePath="/admin/team"
    >
      {() => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Engineering &amp; Studio Team ({members.length})</h2>
          {members.length === 0 ? (
            <p className="mt-3 text-sm text-[#E8EAF0]/65">No team members registered in D1 yet.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {members.map((m) => (
                <li key={m.id} className="flex items-center justify-between rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 text-sm">
                  <div>
                    <p className="font-semibold text-white">{m.name}</p>
                    <p className="text-xs text-[#E8EAF0]/60">{m.email}</p>
                  </div>
                  <span className="font-mono text-xs text-[#65D9E8] uppercase">{m.role}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </AdminShell>
  );
}
