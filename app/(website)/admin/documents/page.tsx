import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "Documents & Contracts — Admin", path: "/admin/documents" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDocumentsPage() {
  const db = await getD1Database();
  const docs = db
    ? (await db
        .prepare("SELECT id, title, doc_type, version, client_visible, created_at FROM documents ORDER BY created_at DESC LIMIT 30")
        .all<{ id: string; title: string; doc_type: string; version: number; client_visible: number; created_at: string }>()).results
    : [];

  return (
    <AdminShell
      title="Documents &amp; Contracts."
      description="Versioned proposals, contracts, and project documents stored in private Cloudflare R2."
      activePath="/admin/documents"
    >
      {() => (
        <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
          <h2 className="font-display text-xl font-bold text-white">Documents ({docs.length})</h2>
          {docs.length === 0 ? (
            <p className="mt-3 text-sm text-[#E8EAF0]/65">No documents stored yet. Requires D1 + private R2 bucket.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {docs.map((d) => (
                <li key={d.id} className="flex items-center justify-between rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 text-sm">
                  <span className="font-semibold text-white">{d.title} (v{d.version})</span>
                  <span className="font-mono text-xs text-[#65D9E8] uppercase">
                    {d.doc_type} · {d.client_visible ? "Shared" : "Internal"}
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
