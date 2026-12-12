import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClientLoginForm } from "@/components/portal/ClientLoginForm";
import { Container } from "@/components/ui/Container";
import { getServerSession, isClientSession } from "@/lib/auth";
import { getD1Database } from "@/lib/db";
import { formatCurrencyCents } from "@/lib/finance";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Client Portal",
    description: "Private client project dashboard, milestones, documents, and invoices.",
    path: "/portal",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PortalPage() {
  const session = await getServerSession();
  const db = await getD1Database();
  const authorized = isClientSession(session) && Boolean(db);

  const clientId = isClientSession(session) ? session.clientId! : "";

  const projects =
    authorized && db
      ? (await db
          .prepare("SELECT id, name, status, deadline_at FROM projects WHERE client_id = ? ORDER BY updated_at DESC")
          .bind(clientId)
          .all<{ id: string; name: string; status: string; deadline_at: string | null }>()).results
      : [];

  const invoices =
    authorized && db
      ? (await db
          .prepare("SELECT id, invoice_number, status, total_cents, currency, due_date FROM invoices WHERE client_id = ? ORDER BY created_at DESC")
          .bind(clientId)
          .all<{ id: string; invoice_number: string; status: string; total_cents: number; currency: string; due_date: string }>()).results
      : [];

  const documents =
    authorized && db
      ? (await db
          .prepare("SELECT id, title, doc_type, version FROM documents WHERE client_id = ? AND client_visible = 1 ORDER BY created_at DESC")
          .bind(clientId)
          .all<{ id: string; title: string; doc_type: string; version: number }>()).results
      : [];

  return (
    <>
      <PageHeader
        eyebrow="GR // Client Workspace"
        title="Client Portal."
        description="View your active project progress, milestones, shared documents, proposals, and invoices."
      />

      <section className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="space-y-8">
          {!authorized ? (
            <div className="mx-auto max-w-lg">
              <ClientLoginForm dbConfigured={Boolean(db)} />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#171B26]/80 p-5 text-sm text-[#E8EAF0]">
                Signed in as <strong className="text-white">{session?.name}</strong> (Client ID: <code className="font-mono text-[#65D9E8]">{clientId}</code>)
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
                  <h2 className="font-display text-lg font-bold text-white">Your Projects ({projects.length})</h2>
                  {projects.length === 0 ? (
                    <p className="mt-3 text-xs text-[#E8EAF0]/60">No projects assigned.</p>
                  ) : (
                    <ul className="mt-3 space-y-2 text-xs">
                      {projects.map((p) => (
                        <li key={p.id} className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3">
                          <p className="font-semibold text-white">{p.name}</p>
                          <p className="text-[#65D9E8]">{p.status}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
                  <h2 className="font-display text-lg font-bold text-white">Shared Documents ({documents.length})</h2>
                  {documents.length === 0 ? (
                    <p className="mt-3 text-xs text-[#E8EAF0]/60">No shared documents.</p>
                  ) : (
                    <ul className="mt-3 space-y-2 text-xs">
                      {documents.map((d) => (
                        <li key={d.id} className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3">
                          <p className="font-semibold text-white">{d.title} (v{d.version})</p>
                          <p className="text-[#E8EAF0]/60 uppercase">{d.doc_type}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6">
                  <h2 className="font-display text-lg font-bold text-white">Invoices ({invoices.length})</h2>
                  {invoices.length === 0 ? (
                    <p className="mt-3 text-xs text-[#E8EAF0]/60">No invoices available.</p>
                  ) : (
                    <ul className="mt-3 space-y-2 text-xs">
                      {invoices.map((inv) => (
                        <li key={inv.id} className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3">
                          <p className="font-mono font-semibold text-white">{inv.invoice_number}</p>
                          <p className="text-[#65D9E8]">
                            {formatCurrencyCents(inv.total_cents, inv.currency)} · {inv.status}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
