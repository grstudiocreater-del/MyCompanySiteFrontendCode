import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { PIPELINE_STAGES, type LeadRecord } from "@/lib/crm";
import { getD1Database } from "@/lib/db";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "CRM & Pipeline — Admin", path: "/admin/crm" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminCrmPage() {
  const db = await getD1Database();
  const leads = db
    ? (await db
        .prepare("SELECT id, name, email, company, source, stage, score, assigned_to, next_follow_up_at, summary, created_at FROM leads ORDER BY created_at DESC LIMIT 50")
        .all<LeadRecord>()).results
    : [];

  return (
    <AdminShell
      title="CRM &amp; Lead Intelligence."
      description="Visual sales pipeline, lead scoring, source tracking, and follow-up management."
      activePath="/admin/crm"
    >
      {() => (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STAGES.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage);
            return (
              <div key={stage} className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-4">
                <div className="flex items-center justify-between border-b border-[#E8EAF0]/10 pb-2.5">
                  <h2 className="font-mono text-xs font-semibold text-[#65D9E8] uppercase">{stage}</h2>
                  <span className="font-mono text-xs text-[#E8EAF0]/55">{stageLeads.length}</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {stageLeads.length === 0 ? (
                    <p className="text-xs text-[#E8EAF0]/45">No leads in stage</p>
                  ) : (
                    stageLeads.map((lead) => (
                      <div key={lead.id} className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3 text-xs">
                        <p className="font-semibold text-white">{lead.name}</p>
                        <p className="text-[#E8EAF0]/60">{lead.email}</p>
                        <p className="mt-1 font-mono text-[10px] text-[#A477FF]">Score: {lead.score}/100 · {lead.source}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminShell>
  );
}
