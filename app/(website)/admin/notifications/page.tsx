import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Notifications — Admin", path: "/admin/notifications" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminNotificationsPage() {
  const db = await getD1Database();
  const items = db
    ? (await db
        .prepare("SELECT id, category, priority, title, is_read, created_at FROM notifications ORDER BY created_at DESC LIMIT 30")
        .all<{ id: string; category: string; priority: string; title: string; is_read: number; created_at: string }>()).results
    : [];

  return (
    <AdminShell
      title="Notification Center."
      description="Centralized alerts for leads, proposals, deadlines, invoices, and automation events."
      activePath="/admin/notifications"
    >
      {() => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Notifications ({items.length})</h2>
          {items.length === 0 ? (
            <p className="mt-3 text-sm text-[#E8EAF0]/65">No notifications logged yet.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {items.map((n) => (
                <li key={n.id} className="flex items-center justify-between rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 text-sm">
                  <span className="font-medium text-white">{n.title}</span>
                  <span className="font-mono text-xs text-[#65D9E8] uppercase">
                    {n.category} · {n.priority}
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
